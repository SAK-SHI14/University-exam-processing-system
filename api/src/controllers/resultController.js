const db = require('../utils/db');

exports.enterMarks = async (req, res) => {
    const { student_id, exam_id, marks_obtained } = req.body;

    const client = await db.getClient();
    try {
        await client.query('BEGIN');

        // 1. Validate marks against max marks
        const examInfo = await client.query('SELECT max_marks, semester_id, course_id FROM exams WHERE exam_id = $1', [exam_id]);
        if (marks_obtained > examInfo.rows[0].max_marks) {
            throw new Error('Marks exceed maximum allowable marks.');
        }

        // 2. Insert result
        await client.query(
            'INSERT INTO exam_results (student_id, exam_id, marks_obtained) VALUES ($1, $2, $3) ON CONFLICT (student_id, exam_id) DO UPDATE SET marks_obtained = $3',
            [student_id, exam_id, marks_obtained]
        );

        // 3. Trigger derived calculations via Stored Procedures
        const { semester_id, course_id } = examInfo.rows[0];

        // Process Course Grade (aggregates all exams for the course)
        await client.query('SELECT process_course_grade($1, $2, $3)', [student_id, course_id, semester_id]);

        // Re-calculate SGPA for the semester
        await client.query('SELECT calculate_sgpa($1, $2)', [student_id, semester_id]);

        // Re-calculate CGPA
        await client.query('SELECT calculate_cgpa($1)', [student_id]);

        await client.query('COMMIT');
        res.status(200).json({ message: 'Marks recorded and performance indices updated.' });
    } catch (error) {
        await client.query('ROLLBACK');
        res.status(500).json({ error: error.message });
    } finally {
        client.release();
    }
};

exports.lockResults = async (req, res) => {
    const { examId } = req.params;
    try {
        await db.query('UPDATE exam_results SET is_locked = TRUE WHERE exam_id = $1', [examId]);
        res.status(200).json({ message: 'Results locked successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
