const db = require('../utils/db');

// GET all exams with course name (for dropdowns)
exports.getAllExams = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT e.exam_id, e.type, e.max_marks,
                   c.course_code, c.course_name,
                   sem.term, sem.academic_year
            FROM exams e
            JOIN courses c ON e.course_id = c.course_id
            JOIN semesters sem ON e.semester_id = sem.semester_id
            ORDER BY sem.start_date DESC, c.course_code, e.type
        `);
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET all semesters
exports.getAllSemesters = async (req, res) => {
    try {
        const result = await db.query(
            'SELECT * FROM semesters ORDER BY start_date DESC'
        );
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
