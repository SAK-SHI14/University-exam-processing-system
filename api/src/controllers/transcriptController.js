const db = require('../utils/db');

exports.getTranscript = async (req, res) => {
    const { studentId } = req.params;

    try {
        // 1. Get Student Info
        const student = await db.query('SELECT * FROM students WHERE student_id = $1', [studentId]);
        if (student.rows.length === 0) return res.status(404).json({ error: 'Student not found' });

        // 2. Get Cumulative Data
        const cgpaData = await db.query('SELECT * FROM cumulative_cgpa WHERE student_id = $1', [studentId]);

        // 3. Get Semester-wise breakdown
        const courseGrades = await db.query(`
      SELECT 
        sem.academic_year, sem.term, 
        c.course_code, c.course_name, c.credits,
        cg.total_marks, cg.letter_grade, cg.grade_point,
        t.sgpa
      FROM course_grades cg
      JOIN courses c ON cg.course_id = c.course_id
      JOIN semesters sem ON cg.semester_id = sem.semester_id
      LEFT JOIN transcripts t ON cg.student_id = t.student_id AND cg.semester_id = t.semester_id
      WHERE cg.student_id = $1
      ORDER BY sem.start_date, c.course_code
    `, [studentId]);

        res.status(200).json({
            student: student.rows[0],
            cgpa: cgpaData.rows[0]?.cgpa || 0,
            total_credits: cgpaData.rows[0]?.total_credits_earned || 0,
            history: courseGrades.rows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getToppers = async (req, res) => {
    const { semesterId } = req.params;
    try {
        const result = await db.query(`
            SELECT s.first_name, s.last_name, s.roll_number, t.sgpa
            FROM transcripts t
            JOIN students s ON t.student_id = s.student_id
            WHERE t.semester_id = $1
            ORDER BY t.sgpa DESC
            LIMIT 10
        `, [semesterId]);
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
