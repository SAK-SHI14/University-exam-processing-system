-- University Management System: Stored Procedures & Logic

-- 1. Function to map marks to Grade/Grade Point
CREATE OR REPLACE FUNCTION calculate_grade(marks DECIMAL) 
RETURNS TABLE(letter_grade VARCHAR, grade_point INTEGER) AS $$
BEGIN
    IF marks >= 90 THEN RETURN QUERY SELECT 'O'::VARCHAR, 10;
    ELSIF marks >= 80 THEN RETURN QUERY SELECT 'A+'::VARCHAR, 9;
    ELSIF marks >= 70 THEN RETURN QUERY SELECT 'A'::VARCHAR, 8;
    ELSIF marks >= 60 THEN RETURN QUERY SELECT 'B+'::VARCHAR, 7;
    ELSIF marks >= 50 THEN RETURN QUERY SELECT 'B'::VARCHAR, 6;
    ELSIF marks >= 40 THEN RETURN QUERY SELECT 'C'::VARCHAR, 5;
    ELSE RETURN QUERY SELECT 'F'::VARCHAR, 0;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- 2. Procedure to process course grades after marks entry
-- This aggregates midterm, endterm, etc. for a course.
CREATE OR REPLACE FUNCTION process_course_grade(p_student_id UUID, p_course_id UUID, p_semester_id UUID)
RETURNS VOID AS $$
DECLARE
    v_total_marks DECIMAL;
    v_letter_grade VARCHAR(2);
    v_grade_point INTEGER;
    v_is_passed BOOLEAN;
BEGIN
    -- Sum all exam marks for this course (Midterm + Endterm + etc)
    SELECT SUM(marks_obtained) INTO v_total_marks
    FROM exam_results er
    JOIN exams e ON er.exam_id = e.exam_id
    WHERE er.student_id = p_student_id 
    AND e.course_id = p_course_id 
    AND e.semester_id = p_semester_id;

    -- Calculate grade
    SELECT letter_grade, grade_point INTO v_letter_grade, v_grade_point 
    FROM calculate_grade(v_total_marks);

    v_is_passed := (v_grade_point > 0);

    -- Insert or Update course_grades
    INSERT INTO course_grades (student_id, course_id, semester_id, total_marks, letter_grade, grade_point, is_passed)
    VALUES (p_student_id, p_course_id, p_semester_id, v_total_marks, v_letter_grade, v_grade_point, v_is_passed)
    ON CONFLICT (student_id, course_id, semester_id) 
    DO UPDATE SET 
        total_marks = EXCLUDED.total_marks,
        letter_grade = EXCLUDED.letter_grade,
        grade_point = EXCLUDED.grade_point,
        is_passed = EXCLUDED.is_passed;
END;
$$ LANGUAGE plpgsql;

-- 3. Procedure to calculate SGPA
CREATE OR REPLACE FUNCTION calculate_sgpa(p_student_id UUID, p_semester_id UUID)
RETURNS VOID AS $$
DECLARE
    v_total_weighted_points DECIMAL := 0;
    v_total_credits INTEGER := 0;
    v_sgpa DECIMAL(4,2);
    v_status VARCHAR(20);
BEGIN
    -- SGPA = Σ(Credit × GradePoint) / Σ(Credit)
    SELECT 
        SUM(cg.grade_point * c.credits),
        SUM(c.credits)
    INTO v_total_weighted_points, v_total_credits
    FROM course_grades cg
    JOIN courses c ON cg.course_id = c.course_id
    WHERE cg.student_id = p_student_id AND cg.semester_id = p_semester_id;

    IF v_total_credits > 0 THEN
        v_sgpa := v_total_weighted_points / v_total_credits;
    ELSE
        v_sgpa := 0.00;
    END IF;

    -- Determine status
    IF EXISTS (SELECT 1 FROM course_grades WHERE student_id = p_student_id AND semester_id = p_semester_id AND letter_grade = 'F') THEN
        v_status := 'Fail';
    ELSIF v_sgpa < 4.0 THEN
        v_status := 'Probation';
    ELSE
        v_status := 'Pass';
    END IF;

    -- Update Transcripts
    INSERT INTO transcripts (student_id, semester_id, sgpa, total_credits_earned, academic_status)
    VALUES (p_student_id, p_semester_id, v_sgpa, v_total_credits, v_status)
    ON CONFLICT (student_id, semester_id) 
    DO UPDATE SET 
        sgpa = EXCLUDED.sgpa,
        total_credits_earned = EXCLUDED.total_credits_earned,
        academic_status = EXCLUDED.academic_status,
        updated_at = CURRENT_TIMESTAMP;
END;
$$ LANGUAGE plpgsql;

-- 4. Procedure to calculate CGPA
CREATE OR REPLACE FUNCTION calculate_cgpa(p_student_id UUID)
RETURNS VOID AS $$
DECLARE
    v_cum_weighted_points DECIMAL := 0;
    v_cum_credits INTEGER := 0;
    v_cgpa DECIMAL(4,2);
BEGIN
    -- CGPA = Σ(All Semester Credit × GradePoint) / Σ(All Credits)
    -- Important: For repeated courses (Reappear), the latest grade should overwrite the old one.
    -- In this schema, course_grades (student_id, course_id, semester_id) is unique.
    -- For Reappear, the user enters a new result in a new semester or updates existing.
    
    SELECT 
        SUM(cg.grade_point * c.credits),
        SUM(c.credits)
    INTO v_cum_weighted_points, v_cum_credits
    FROM course_grades cg
    JOIN courses c ON cg.course_id = c.course_id
    WHERE cg.student_id = p_student_id;

    IF v_cum_credits > 0 THEN
        v_cgpa := v_cum_weighted_points / v_cum_credits;
    ELSE
        v_cgpa := 0.00;
    END IF;

    INSERT INTO cumulative_cgpa (student_id, cgpa, total_credits_earned)
    VALUES (p_student_id, v_cgpa, v_cum_credits)
    ON CONFLICT (student_id) 
    DO UPDATE SET 
        cgpa = EXCLUDED.cgpa,
        total_credits_earned = EXCLUDED.total_credits_earned,
        last_updated = CURRENT_TIMESTAMP;
END;
$$ LANGUAGE plpgsql;

-- 5. Trigger for Exam Scheduling Conflict Detection
CREATE OR REPLACE FUNCTION check_exam_conflict()
RETURNS TRIGGER AS $$
BEGIN
    -- Check if venue is overbooked at the same time
    IF EXISTS (
        SELECT 1 FROM exam_schedules
        WHERE venue = NEW.venue 
        AND exam_date = NEW.exam_date
        AND schedule_id <> NEW.schedule_id
        AND (
            (NEW.start_time, NEW.end_time) OVERLAPS (start_time, end_time)
        )
    ) THEN
        RAISE EXCEPTION 'Venue Overbooking: Venue % is already booked for this time slot.', NEW.venue;
    END IF;

    -- Check if many exams are scheduled for the same student (Simplified: one exam per slot per room capacity check)
    -- Real-world would check student groups/sections
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_check_exam_conflict
BEFORE INSERT OR UPDATE ON exam_schedules
FOR EACH ROW EXECUTE FUNCTION check_exam_conflict();
