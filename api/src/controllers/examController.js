const db = require('../utils/db');

exports.createExam = async (req, res) => {
    const { course_id, semester_id, type, max_marks } = req.body;

    try {
        // 1. Check if semester is closed
        const semCheck = await db.query('SELECT is_closed FROM semesters WHERE semester_id = $1', [semester_id]);
        if (semCheck.rows[0].is_closed) {
            return res.status(400).json({ error: 'Cannot create exam. Semester is closed.' });
        }

        // 2. Insert Exam
        const result = await db.query(
            'INSERT INTO exams (course_id, semester_id, type, max_marks) VALUES ($1, $2, $3, $4) RETURNING *',
            [course_id, semester_id, type, max_marks]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.scheduleExam = async (req, res) => {
    const { exam_id, exam_date, start_time, end_time, venue, room_capacity } = req.body;

    try {
        const result = await db.query(
            'INSERT INTO exam_schedules (exam_id, exam_date, start_time, end_time, venue, room_capacity) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [exam_id, exam_date, start_time, end_time, venue, room_capacity]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        // Trigger in DB will also catch conflicts
        res.status(500).json({ error: error.message });
    }
};

exports.getSchedule = async (req, res) => {
    const { semesterId } = req.params;
    try {
        const result = await db.query(
            'SELECT e.type, c.course_code, es.* FROM exam_schedules es JOIN exams e ON es.exam_id = e.exam_id JOIN courses c ON e.course_id = c.course_id WHERE e.semester_id = $1',
            [semesterId]
        );
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
