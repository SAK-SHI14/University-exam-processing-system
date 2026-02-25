-- ============================================================
-- UMS: Winter 2025-26 Seed Data
-- ============================================================

-- 1. Winter 2025-26 Semester
INSERT INTO semesters (academic_year, term, start_date, end_date) VALUES
('2025-2026', 'Winter', '2025-11-01', '2026-03-31')
ON CONFLICT (academic_year, term) DO NOTHING;

-- 2. Additional Courses
INSERT INTO courses (course_code, course_name, credits, department) VALUES
('CS301', 'Database Management Systems', 4, 'Computer Science'),
('CS302', 'Computer Networks', 3, 'Computer Science'),
('CS303', 'Operating Systems', 4, 'Computer Science'),
('MATH201', 'Discrete Mathematics', 4, 'Mathematics')
ON CONFLICT (course_code) DO NOTHING;

-- 3. Insert 60 Students
INSERT INTO students (roll_number, first_name, last_name, email, date_of_birth, admission_year, status) VALUES
('S004','Neha','Sharma','neha.sharma@university.edu','2004-03-12',2023,'Active'),
('S005','Rohan','Mehta','rohan.mehta@university.edu','2004-07-25',2023,'Active'),
('S006','Priya','Patel','priya.patel@university.edu','2004-01-08',2023,'Active'),
('S007','Arjun','Singh','arjun.singh@university.edu','2003-11-15',2023,'Active'),
('S008','Divya','Gupta','divya.gupta@university.edu','2004-09-22',2023,'Active'),
('S009','Karthik','Iyer','karthik.iyer@university.edu','2003-05-30',2023,'Active'),
('S010','Anjali','Reddy','anjali.reddy@university.edu','2004-04-18',2023,'Active'),
('S011','Vikram','Joshi','vikram.joshi@university.edu','2003-12-05',2023,'Active'),
('S012','Sneha','Nair','sneha.nair@university.edu','2004-08-14',2023,'Active'),
('S013','Rahul','Kumar','rahul.kumar@university.edu','2004-02-27',2023,'Active'),
('S014','Pooja','Verma','pooja.verma@university.edu','2003-10-11',2023,'Active'),
('S015','Aditya','Bansal','aditya.bansal@university.edu','2004-06-03',2023,'Active'),
('S016','Meera','Pillai','meera.pillai@university.edu','2004-01-19',2023,'Active'),
('S017','Suresh','Rao','suresh.rao@university.edu','2003-09-08',2023,'Active'),
('S018','Kavya','Desai','kavya.desai@university.edu','2004-05-22',2023,'Active'),
('S019','Amit','Tiwari','amit.tiwari@university.edu','2003-07-14',2023,'Active'),
('S020','Ritika','Saxena','ritika.saxena@university.edu','2004-11-30',2023,'Active'),
('S021','Gaurav','Pandey','gaurav.pandey@university.edu','2004-03-07',2023,'Active'),
('S022','Lakshmi','Krishnan','lakshmi.krishnan@university.edu','2003-08-16',2023,'Active'),
('S023','Harsh','Malhotra','harsh.malhotra@university.edu','2004-12-01',2023,'Active'),
('S024','Ishaan','Choudhary','ishaan.choudhary@university.edu','2003-06-20',2023,'Active'),
('S025','Nidhi','Agarwal','nidhi.agarwal@university.edu','2004-04-09',2023,'Active'),
('S026','Siddharth','Kulkarni','siddharth.kulkarni@university.edu','2003-02-28',2023,'Active'),
('S027','Tanvi','Shah','tanvi.shah@university.edu','2004-10-17',2023,'Active'),
('S028','Manav','Bose','manav.bose@university.edu','2003-09-25',2023,'Active'),
('S029','Riya','Chatterjee','riya.chatterjee@university.edu','2004-07-04',2023,'Active'),
('S030','Dev','Kapoor','dev.kapoor@university.edu','2003-03-13',2023,'Active'),
('S031','Shreya','Ghosh','shreya.ghosh@university.edu','2004-05-28',2023,'Active'),
('S032','Nikhil','Mishra','nikhil.mishra@university.edu','2003-11-06',2023,'Active'),
('S033','Deepika','Jain','deepika.jain@university.edu','2004-08-23',2023,'Active'),
('S034','Yash','Sinha','yash.sinha@university.edu','2003-04-15',2023,'Active'),
('S035','Ananya','Menon','ananya.menon@university.edu','2004-09-11',2023,'Active'),
('S036','Rohit','Dubey','rohit.dubey@university.edu','2003-01-30',2023,'Active'),
('S037','Simran','Arora','simran.arora@university.edu','2004-06-19',2023,'Active'),
('S038','Kunal','Thakur','kunal.thakur@university.edu','2003-12-24',2023,'Active'),
('S039','Bhavya','Sethi','bhavya.sethi@university.edu','2004-02-14',2023,'Active'),
('S040','Varun','Nanda','varun.nanda@university.edu','2003-07-07',2023,'Active'),
('S041','Pallavi','Tomar','pallavi.tomar@university.edu','2004-11-22',2023,'Active'),
('S042','Shubham','Bajaj','shubham.bajaj@university.edu','2003-05-18',2023,'Active'),
('S043','Preeti','Rawat','preeti.rawat@university.edu','2004-03-31',2023,'Active'),
('S044','Aakash','Tyagi','aakash.tyagi@university.edu','2003-10-02',2023,'Active'),
('S045','Nisha','Garg','nisha.garg@university.edu','2004-01-26',2023,'Active'),
('S046','Mohit','Saini','mohit.saini@university.edu','2003-08-09',2023,'Active'),
('S047','Swati','Dhawan','swati.dhawan@university.edu','2004-07-15',2023,'Active'),
('S048','Rajan','Malik','rajan.malik@university.edu','2003-04-27',2023,'Active'),
('S049','Ankita','Yadav','ankita.yadav@university.edu','2004-09-03',2023,'Active'),
('S050','Piyush','Soni','piyush.soni@university.edu','2003-02-11',2023,'Active'),
('S051','Aarohi','Bhatt','aarohi.bhatt@university.edu','2004-12-18',2023,'Active'),
('S052','Parth','Chauhan','parth.chauhan@university.edu','2003-06-06',2023,'Active'),
('S053','Kriti','Shukla','kriti.shukla@university.edu','2004-04-24',2023,'Active'),
('S054','Sameer','Ahuja','sameer.ahuja@university.edu','2003-11-13',2023,'Active'),
('S055','Vidya','Murthy','vidya.murthy@university.edu','2004-08-05',2023,'Active'),
('S056','Naveen','Prasad','naveen.prasad@university.edu','2003-03-22',2023,'Active'),
('S057','Sonal','Khanna','sonal.khanna@university.edu','2004-10-08',2023,'Active'),
('S058','Tarun','Mittal','tarun.mittal@university.edu','2003-01-17',2023,'Active'),
('S059','Aishwarya','Pillai','aishwarya.pillai@university.edu','2004-06-29',2023,'Active'),
('S060','Chirag','Rastogi','chirag.rastogi@university.edu','2003-09-14',2023,'Probation'),
('S061','Disha','Bhardwaj','disha.bhardwaj@university.edu','2004-05-01',2023,'Active'),
('S062','Mayank','Dixit','mayank.dixit@university.edu','2003-12-10',2023,'Active'),
('S063','Ruchi','Anand','ruchi.anand@university.edu','2004-02-06',2023,'Active')
ON CONFLICT (roll_number) DO NOTHING;

-- 4. Enroll all students in Winter 2025-26
DO $$
DECLARE
    v_sem UUID := (SELECT semester_id FROM semesters WHERE term='Winter' AND academic_year='2025-2026');
    v_cs301 UUID := (SELECT course_id FROM courses WHERE course_code='CS301');
    v_cs302 UUID := (SELECT course_id FROM courses WHERE course_code='CS302');
    v_cs303 UUID := (SELECT course_id FROM courses WHERE course_code='CS303');
    v_math201 UUID := (SELECT course_id FROM courses WHERE course_code='MATH201');
    sid UUID;
BEGIN
    FOR sid IN SELECT student_id FROM students WHERE roll_number >= 'S001' AND roll_number <= 'S063' LOOP
        INSERT INTO student_enrollments(student_id,course_id,semester_id) VALUES
        (sid,v_cs301,v_sem),(sid,v_cs302,v_sem),
        (sid,v_cs303,v_sem),(sid,v_math201,v_sem)
        ON CONFLICT DO NOTHING;
    END LOOP;
END $$;

-- 5. Create Exams
DO $$
DECLARE
    v_sem UUID := (SELECT semester_id FROM semesters WHERE term='Winter' AND academic_year='2025-2026');
    v_cs301 UUID := (SELECT course_id FROM courses WHERE course_code='CS301');
    v_cs302 UUID := (SELECT course_id FROM courses WHERE course_code='CS302');
    v_cs303 UUID := (SELECT course_id FROM courses WHERE course_code='CS303');
    v_math201 UUID := (SELECT course_id FROM courses WHERE course_code='MATH201');
BEGIN
    INSERT INTO exams(course_id,semester_id,type,max_marks) VALUES
    (v_cs301,v_sem,'Midterm',40),(v_cs301,v_sem,'Endterm',60),
    (v_cs302,v_sem,'Midterm',40),(v_cs302,v_sem,'Endterm',60),
    (v_cs303,v_sem,'Midterm',40),(v_cs303,v_sem,'Endterm',60),
    (v_math201,v_sem,'Midterm',40),(v_math201,v_sem,'Endterm',60)
    ON CONFLICT(course_id,semester_id,type) DO NOTHING;
END $$;

-- 6. Schedule Endterm Exams (each exam: unique date + unique room to avoid trigger)
DO $$
DECLARE
    v_sem UUID := (SELECT semester_id FROM semesters WHERE term='Winter' AND academic_year='2025-2026');
    eid UUID;
    already_scheduled BOOLEAN;
BEGIN
    eid:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS301'));
    already_scheduled:=(SELECT EXISTS(SELECT 1 FROM exam_schedules WHERE exam_id=eid));
    IF NOT already_scheduled THEN INSERT INTO exam_schedules(exam_id,exam_date,start_time,end_time,venue,room_capacity) VALUES(eid,'2026-03-10','09:00','12:00','Room 101',200); END IF;

    eid:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS302'));
    already_scheduled:=(SELECT EXISTS(SELECT 1 FROM exam_schedules WHERE exam_id=eid));
    IF NOT already_scheduled THEN INSERT INTO exam_schedules(exam_id,exam_date,start_time,end_time,venue,room_capacity) VALUES(eid,'2026-03-11','09:00','12:00','Room 102',200); END IF;

    eid:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS303'));
    already_scheduled:=(SELECT EXISTS(SELECT 1 FROM exam_schedules WHERE exam_id=eid));
    IF NOT already_scheduled THEN INSERT INTO exam_schedules(exam_id,exam_date,start_time,end_time,venue,room_capacity) VALUES(eid,'2026-03-12','09:00','12:00','Room 103',200); END IF;

    eid:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='MATH201'));
    already_scheduled:=(SELECT EXISTS(SELECT 1 FROM exam_schedules WHERE exam_id=eid));
    IF NOT already_scheduled THEN INSERT INTO exam_schedules(exam_id,exam_date,start_time,end_time,venue,room_capacity) VALUES(eid,'2026-03-13','09:00','12:00','Room 104',200); END IF;
END $$;

-- 7. Enter marks using a helper function call per student
DO $$
DECLARE
    v_sem  UUID := (SELECT semester_id FROM semesters WHERE term='Winter' AND academic_year='2025-2026');
    e1m UUID; e1e UUID; e2m UUID; e2e UUID; e3m UUID; e3e UUID; e4m UUID; e4e UUID;
    sid UUID;
    -- arrays: roll, cs301mid, cs301end, cs302mid, cs302end, cs303mid, cs303end, math201mid, math201end
    rolls  TEXT[]    := ARRAY['S001','S002','S003','S004','S005','S006','S007','S008','S009','S010','S011','S012','S013','S014','S015','S016','S017','S018','S019','S020','S021','S022','S023','S024','S025','S026','S027','S028','S029','S030','S031','S032','S033','S034','S035','S036','S037','S038','S039','S040','S041','S042','S043','S044','S045','S046','S047','S048','S049','S050','S051','S052','S053','S054','S055','S056','S057','S058','S059','S060','S061','S062','S063'];
    m1s DECIMAL[] := ARRAY[37,22,32,38,35,39,28,38,36,34,40,31,37,25,36,39,33,40,28,37,34,38,30,36,39,32,37,24,38,35,40,29,36,33,38,27,35,40,31,37,34,38,26,36,39,30,37,33,40,28,38,35,39,32,37,34,40,25,38,20,36,39,34];
    e1s DECIMAL[] := ARRAY[57,33,50,58,53,59,40,56,54,52,59,47,55,36,55,58,50,60,42,56,51,57,45,54,59,48,56,35,58,53,60,43,55,50,57,40,53,59,46,56,52,57,39,54,58,45,55,50,60,42,58,53,59,48,56,52,60,37,57,28,54,59,51];
    m2s DECIMAL[] := ARRAY[36,21,30,37,33,38,27,37,35,33,39,30,36,23,35,38,32,39,27,36,33,37,29,35,38,31,36,22,37,34,39,28,35,32,37,25,34,39,30,36,33,37,24,35,38,29,36,32,39,27,37,34,38,31,36,33,39,23,37,18,35,38,33];
    e2s DECIMAL[] := ARRAY[54,31,47,56,50,57,38,55,52,50,58,45,54,34,53,57,48,59,40,54,50,56,43,52,57,46,54,33,56,51,58,41,53,48,55,37,51,58,44,54,50,56,36,52,57,43,54,48,59,40,56,51,57,46,54,50,58,35,55,26,52,57,50];
    m3s DECIMAL[] := ARRAY[36,18,28,38,32,39,25,36,34,32,38,29,35,21,34,37,31,38,26,35,32,36,28,34,37,30,35,20,36,33,38,27,34,31,36,23,33,38,29,35,32,36,22,34,37,28,35,31,38,25,36,33,37,30,35,32,38,21,36,15,34,37,32];
    e3s DECIMAL[] := ARRAY[52,27,44,57,48,58,35,53,51,48,57,43,53,31,51,56,46,58,38,53,48,54,42,51,56,44,52,30,55,49,57,39,51,46,54,35,50,57,43,53,48,54,33,51,55,41,52,46,58,38,55,49,56,44,52,48,57,32,54,22,51,56,48];
    m4s DECIMAL[] := ARRAY[33,15,29,36,31,38,24,35,33,30,37,28,34,19,33,36,30,37,24,34,31,35,26,33,36,29,34,18,35,32,37,25,33,30,35,21,32,37,28,34,31,35,20,33,36,27,34,30,37,23,35,32,36,29,34,31,37,19,35,13,33,36,31];
    e4s DECIMAL[] := ARRAY[52,22,47,55,47,57,34,52,50,46,56,41,51,28,49,55,44,57,36,51,47,53,39,50,55,43,51,27,53,48,56,37,50,45,52,32,48,56,41,51,47,53,30,50,54,40,51,44,57,35,53,48,55,43,51,46,56,28,52,20,49,55,46];
    i INT;
BEGIN
    e1m:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Midterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS301'));
    e1e:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS301'));
    e2m:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Midterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS302'));
    e2e:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS302'));
    e3m:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Midterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS303'));
    e3e:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='CS303'));
    e4m:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Midterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='MATH201'));
    e4e:=(SELECT e.exam_id FROM exams e WHERE e.semester_id=v_sem AND e.type='Endterm' AND e.course_id=(SELECT course_id FROM courses WHERE course_code='MATH201'));

    FOR i IN 1..array_length(rolls,1) LOOP
        sid:=(SELECT student_id FROM students WHERE roll_number=rolls[i]);
        IF sid IS NULL THEN CONTINUE; END IF;
        INSERT INTO exam_results(student_id,exam_id,marks_obtained) VALUES
        (sid,e1m,m1s[i]),(sid,e1e,e1s[i]),
        (sid,e2m,m2s[i]),(sid,e2e,e2s[i]),
        (sid,e3m,m3s[i]),(sid,e3e,e3s[i]),
        (sid,e4m,m4s[i]),(sid,e4e,e4s[i])
        ON CONFLICT(student_id,exam_id) DO UPDATE SET marks_obtained=EXCLUDED.marks_obtained;

        PERFORM process_course_grade(sid,(SELECT course_id FROM courses WHERE course_code='CS301'),v_sem);
        PERFORM process_course_grade(sid,(SELECT course_id FROM courses WHERE course_code='CS302'),v_sem);
        PERFORM process_course_grade(sid,(SELECT course_id FROM courses WHERE course_code='CS303'),v_sem);
        PERFORM process_course_grade(sid,(SELECT course_id FROM courses WHERE course_code='MATH201'),v_sem);
        PERFORM calculate_sgpa(sid,v_sem);
        PERFORM calculate_cgpa(sid);
    END LOOP;
END $$;
