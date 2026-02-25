-- University Management System: Examination & Academic Performance Engine Schema
-- Database: PostgreSQL
-- Design: 3NF Normalized

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Core Tables
CREATE TABLE students (
    student_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    roll_number VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    date_of_birth DATE NOT NULL,
    admission_year INTEGER NOT NULL,
    current_semester INTEGER DEFAULT 1,
    status VARCHAR(20) DEFAULT 'Active', -- Active, Graduated, Probation, Suspended
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE semesters (
    semester_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    academic_year VARCHAR(20) NOT NULL, -- e.g., '2023-2024'
    term VARCHAR(20) NOT NULL, -- e.g., 'Fall', 'Spring', 'Summer'
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_closed BOOLEAN DEFAULT FALSE, -- Cannot create exams if closed
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(academic_year, term)
);

CREATE TABLE courses (
    course_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_code VARCHAR(20) UNIQUE NOT NULL,
    course_name VARCHAR(100) NOT NULL,
    credits INTEGER NOT NULL CHECK (credits > 0),
    department VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Junction Table for Student Enrolment
CREATE TABLE student_enrollments (
    enrollment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES students(student_id),
    course_id UUID REFERENCES courses(course_id),
    semester_id UUID REFERENCES semesters(semester_id),
    enrollment_date DATE DEFAULT CURRENT_DATE,
    UNIQUE(student_id, course_id, semester_id)
);

-- 2. Examination Module
CREATE TYPE exam_type AS ENUM ('Midterm', 'Endterm', 'Practical', 'Reappear');

CREATE TABLE exams (
    exam_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(course_id),
    semester_id UUID REFERENCES semesters(semester_id),
    type exam_type NOT NULL,
    max_marks DECIMAL(5,2) NOT NULL DEFAULT 100.00,
    passing_marks DECIMAL(5,2) NOT NULL DEFAULT 40.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(course_id, semester_id, type)
);

CREATE TABLE exam_schedules (
    schedule_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    exam_id UUID REFERENCES exams(exam_id) UNIQUE,
    exam_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    venue VARCHAR(100) NOT NULL,
    room_capacity INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT time_valid Check (end_time > start_time)
);

-- 3. Marks Entry Module
CREATE TABLE exam_results (
    result_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES students(student_id),
    exam_id UUID REFERENCES exams(exam_id),
    marks_obtained DECIMAL(5,2) NOT NULL CHECK (marks_obtained >= 0),
    is_locked BOOLEAN DEFAULT FALSE, -- Once submitted, faculty cannot change without audit
    submitted_by UUID, -- Link to faculty/admin
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, exam_id)
);

-- Audit log for marks changes
CREATE TABLE marks_audit_logs (
    audit_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    result_id UUID REFERENCES exam_results(result_id),
    old_marks DECIMAL(5,2),
    new_marks DECIMAL(5,2),
    changed_by UUID,
    reason TEXT,
    changed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Grade Mapping & SGPA/CGPA (Derived Data)
CREATE TABLE course_grades (
    grade_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES students(student_id),
    course_id UUID REFERENCES courses(course_id),
    semester_id UUID REFERENCES semesters(semester_id),
    total_marks DECIMAL(5,2),
    letter_grade VARCHAR(2), -- O, A+, A, etc.
    grade_point INTEGER,
    is_passed BOOLEAN DEFAULT FALSE,
    UNIQUE(student_id, course_id, semester_id)
);

CREATE TABLE transcripts (
    transcript_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES students(student_id),
    semester_id UUID REFERENCES semesters(semester_id),
    sgpa DECIMAL(4,2),
    total_credits_earned INTEGER,
    academic_status VARCHAR(20), -- Pass, Probation, Fail
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, semester_id)
);

CREATE TABLE cumulative_cgpa (
    cgpa_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES students(student_id) UNIQUE,
    cgpa DECIMAL(4,2),
    total_credits_earned INTEGER,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_exam_results_student ON exam_results(student_id);
CREATE INDEX idx_exam_results_exam ON exam_results(exam_id);
CREATE INDEX idx_course_grades_student_sem ON course_grades(student_id, semester_id);
CREATE INDEX idx_transcripts_student ON transcripts(student_id);
