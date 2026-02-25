-- University Management System: Sample Seed Data

-- 1. Insert Semesters
INSERT INTO semesters (academic_year, term, start_date, end_date) VALUES
('2023-2024', 'Fall', '2023-09-01', '2023-12-20'),
('2023-2024', 'Spring', '2024-01-15', '2024-05-30');

-- 2. Insert Courses
INSERT INTO courses (course_code, course_name, credits, department) VALUES
('CS101', 'Introduction to Programming', 4, 'Computer Science'),
('MATH101', 'Calculus I', 4, 'Mathematics'),
('PHY101', 'General Physics', 3, 'Physics'),
('CS201', 'Data Structures', 4, 'Computer Science');

-- 3. Insert Students
INSERT INTO students (roll_number, first_name, last_name, email, date_of_birth, admission_year) VALUES
('S001', 'Alice', 'Smith', 'alice@university.edu', '2005-05-15', 2023),
('S002', 'Bob', 'Johnson', 'bob@university.edu', '2004-11-20', 2023),
('S003', 'Charlie', 'Brown', 'charlie@university.edu', '2005-02-10', 2023);

-- 4. Enroll Students in Fall Semester
DO $$
DECLARE
    v_alice UUID := (SELECT student_id FROM students WHERE roll_number = 'S001');
    v_bob UUID := (SELECT student_id FROM students WHERE roll_number = 'S002');
    v_sem1 UUID := (SELECT semester_id FROM semesters WHERE term = 'Fall');
    v_cs101 UUID := (SELECT course_id FROM courses WHERE course_code = 'CS101');
    v_math101 UUID := (SELECT course_id FROM courses WHERE course_code = 'MATH101');
    v_phy101 UUID := (SELECT course_id FROM courses WHERE course_code = 'PHY101');
BEGIN
    INSERT INTO student_enrollments (student_id, course_id, semester_id) VALUES
    (v_alice, v_cs101, v_sem1), (v_alice, v_math101, v_sem1), (v_alice, v_phy101, v_sem1),
    (v_bob, v_cs101, v_sem1), (v_bob, v_math101, v_sem1);
END $$;

-- 5. Create Exams
DO $$
DECLARE
    v_sem1 UUID := (SELECT semester_id FROM semesters WHERE term = 'Fall');
    v_cs101 UUID := (SELECT course_id FROM courses WHERE course_code = 'CS101');
    v_math101 UUID := (SELECT course_id FROM courses WHERE course_code = 'MATH101');
    v_phy101 UUID := (SELECT course_id FROM courses WHERE course_code = 'PHY101');
BEGIN
    -- CS101 Exams
    INSERT INTO exams (course_id, semester_id, type, max_marks) VALUES
    (v_cs101, v_sem1, 'Midterm', 30.00),
    (v_cs101, v_sem1, 'Endterm', 70.00);
    
    -- MATH101 Exams
    INSERT INTO exams (course_id, semester_id, type, max_marks) VALUES
    (v_math101, v_sem1, 'Midterm', 30.00),
    (v_math101, v_sem1, 'Endterm', 70.00);

    -- PHY101 Exams
    INSERT INTO exams (course_id, semester_id, type, max_marks) VALUES
    (v_phy101, v_sem1, 'Endterm', 100.00);
END $$;

-- 6. Schedule Exams
DO $$
DECLARE
    v_cs_mid UUID := (SELECT exam_id FROM exams WHERE type = 'Midterm' AND course_id = (SELECT course_id FROM courses WHERE course_code = 'CS101'));
    v_cs_end UUID := (SELECT exam_id FROM exams WHERE type = 'Endterm' AND course_id = (SELECT course_id FROM courses WHERE course_code = 'CS101'));
BEGIN
    INSERT INTO exam_schedules (exam_id, exam_date, start_time, end_time, venue, room_capacity) VALUES
    (v_cs_mid, '2023-10-15', '09:00:00', '11:00:00', 'Room 101', 50),
    (v_cs_end, '2023-12-15', '14:00:00', '17:00:00', 'Hall A', 200);
END $$;

-- 7. Enter Marks & Trigger Calculations
DO $$
DECLARE
    v_alice UUID := (SELECT student_id FROM students WHERE roll_number = 'S001');
    v_bob UUID := (SELECT student_id FROM students WHERE roll_number = 'S002');
    v_sem1 UUID := (SELECT semester_id FROM semesters WHERE term = 'Fall');
    
    v_cs_mid UUID := (SELECT exam_id FROM exams WHERE type = 'Midterm' AND course_id = (SELECT course_id FROM courses WHERE course_code = 'CS101'));
    v_cs_end UUID := (SELECT exam_id FROM exams WHERE type = 'Endterm' AND course_id = (SELECT course_id FROM courses WHERE course_code = 'CS101'));
    v_math_mid UUID := (SELECT exam_id FROM exams WHERE type = 'Midterm' AND course_id = (SELECT course_id FROM courses WHERE course_code = 'MATH101'));
    v_math_end UUID := (SELECT exam_id FROM exams WHERE type = 'Endterm' AND course_id = (SELECT course_id FROM courses WHERE course_code = 'MATH101'));
    v_phy_end UUID := (SELECT exam_id FROM exams WHERE type = 'Endterm' AND course_id = (SELECT course_id FROM courses WHERE course_code = 'PHY101'));
BEGIN
    -- Alice: CS101 (25+60=85 -> A+), MATH101 (20+55=75 -> A), PHY101 (82 -> A+)
    INSERT INTO exam_results (student_id, exam_id, marks_obtained) VALUES
    (v_alice, v_cs_mid, 25.00), (v_alice, v_cs_end, 60.00),
    (v_alice, v_math_mid, 20.00), (v_alice, v_math_end, 55.00),
    (v_alice, v_phy_end, 82.00);

    -- Bob: CS101 (15+30=45 -> C), MATH101 (10+25=35 -> F)
    INSERT INTO exam_results (student_id, exam_id, marks_obtained) VALUES
    (v_bob, v_cs_mid, 15.00), (v_bob, v_cs_end, 30.00),
    (v_bob, v_math_mid, 10.00), (v_bob, v_math_end, 25.00);

    -- Process Alice's Grades
    PERFORM process_course_grade(v_alice, (SELECT course_id FROM courses WHERE course_code = 'CS101'), v_sem1);
    PERFORM process_course_grade(v_alice, (SELECT course_id FROM courses WHERE course_code = 'MATH101'), v_sem1);
    PERFORM process_course_grade(v_alice, (SELECT course_id FROM courses WHERE course_code = 'PHY101'), v_sem1);
    PERFORM calculate_sgpa(v_alice, v_sem1);
    PERFORM calculate_cgpa(v_alice);

    -- Process Bob's Grades
    PERFORM process_course_grade(v_bob, (SELECT course_id FROM courses WHERE course_code = 'CS101'), v_sem1);
    PERFORM process_course_grade(v_bob, (SELECT course_id FROM courses WHERE course_code = 'MATH101'), v_sem1);
    PERFORM calculate_sgpa(v_bob, v_sem1);
    PERFORM calculate_cgpa(v_bob);
END $$;
