-- University Management System: Advanced Queries

-- 1. Topper per Semester
-- Finds the student with the highest SGPA for each semester
SELECT 
    sem.academic_year, 
    sem.term, 
    s.first_name, 
    s.last_name, 
    t.sgpa
FROM transcripts t
JOIN students s ON t.student_id = s.student_id
JOIN semesters sem ON t.semester_id = sem.semester_id
WHERE t.sgpa = (
    SELECT MAX(sgpa) 
    FROM transcripts 
    WHERE semester_id = t.semester_id
);

-- 2. Subject-wise Fail Percentage
-- Calculates the percentage of students who failed each course
SELECT 
    c.course_code, 
    c.course_name,
    COUNT(CASE WHEN cg.letter_grade = 'F' THEN 1 END) * 100.0 / COUNT(*) as fail_percentage
FROM course_grades cg
JOIN courses c ON cg.course_id = c.course_id
GROUP BY c.course_id, c.course_code, c.course_name;

-- 3. Rank List (Cumulative)
-- Ranks students based on their CGPA
SELECT 
    s.roll_number, 
    s.first_name, 
    s.last_name, 
    cc.cgpa,
    RANK() OVER (ORDER BY cc.cgpa DESC) as rank
FROM cumulative_cgpa cc
JOIN students s ON cc.student_id = s.student_id;

-- 4. Backlog Detection
-- Identifies students who have active backlogs (F grades)
SELECT 
    s.roll_number, 
    s.first_name, 
    s.last_name, 
    c.course_code, 
    sem.term, 
    sem.academic_year
FROM course_grades cg
JOIN students s ON cg.student_id = s.student_id
JOIN courses c ON cg.course_id = c.course_id
JOIN semesters sem ON cg.semester_id = sem.semester_id
WHERE cg.letter_grade = 'F';

-- 5. Student Full Transcript View
-- Aggregated view for a specific student's performance
SELECT 
    s.roll_number,
    sem.academic_year,
    sem.term,
    c.course_code,
    c.course_name,
    cg.total_marks,
    cg.letter_grade,
    cg.grade_point,
    t.sgpa,
    cc.cgpa as cumulative_cgpa
FROM students s
JOIN course_grades cg ON s.student_id = cg.student_id
JOIN courses c ON cg.course_id = c.course_id
JOIN semesters sem ON cg.semester_id = sem.semester_id
LEFT JOIN transcripts t ON s.student_id = t.student_id AND sem.semester_id = t.semester_id
LEFT JOIN cumulative_cgpa cc ON s.student_id = cc.student_id
WHERE s.roll_number = 'S001'
ORDER BY sem.start_date, c.course_code;

-- 6. Department-wise Performance
-- Average CGPA per department
SELECT 
    c.department, 
    AVG(cg.grade_point) as avg_grade_point
FROM course_grades cg
JOIN courses c ON cg.course_id = c.course_id
GROUP BY c.department;

-- 7. Course-wise Grade Distribution
-- Shows how many students got each grade in a course
SELECT 
    c.course_code, 
    cg.letter_grade, 
    COUNT(*) as student_count
FROM course_grades cg
JOIN courses c ON cg.course_id = c.course_id
GROUP BY c.course_code, cg.letter_grade
ORDER BY c.course_code, cg.letter_grade;

-- 8. Students on Probation
-- Students with SGPA below 4.0 in any semester
SELECT DISTINCT 
    s.roll_number, 
    s.first_name, 
    s.last_name, 
    t.sgpa, 
    sem.term
FROM transcripts t
JOIN students s ON t.student_id = s.student_id
JOIN semesters sem ON t.semester_id = sem.semester_id
WHERE t.academic_status = 'Probation';

-- 9. Total Credits Earned tracking
-- Sum of credits for passed courses only
SELECT 
    s.roll_number, 
    SUM(c.credits) as total_credits_earned
FROM course_grades cg
JOIN courses c ON cg.course_id = c.course_id
JOIN students s ON cg.student_id = s.student_id
WHERE cg.is_passed = TRUE
GROUP BY s.student_id, s.roll_number;

-- 10. Exam Schedule Conflicts (Verification Query)
-- Finds if any student has two exams at the same time
-- (Though the trigger prevents venue overbooking, this checks student overlaps)
SELECT 
    se1.student_id,
    e1.type as exam1_type,
    e2.type as exam2_type,
    es1.exam_date,
    es1.start_time as start1,
    es1.end_time as end1,
    es2.start_time as start2,
    es2.end_time as end2
FROM exam_schedules es1
JOIN exams e1 ON es1.exam_id = e1.exam_id
JOIN student_enrollments se1 ON e1.course_id = se1.course_id AND e1.semester_id = se1.semester_id
JOIN exam_schedules es2 ON es1.exam_date = es2.exam_date AND es1.schedule_id < es2.schedule_id
JOIN exams e2 ON es2.exam_id = e2.exam_id
JOIN student_enrollments se2 ON e2.course_id = se2.course_id AND e2.semester_id = se2.semester_id
WHERE se1.student_id = se2.student_id
AND (es1.start_time, es1.end_time) OVERLAPS (es2.start_time, es2.end_time);
