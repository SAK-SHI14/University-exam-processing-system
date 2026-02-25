const db = require('../utils/db');

// GET all students (for dropdowns)
exports.getAllStudents = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT student_id, roll_number, first_name, last_name, email, status
             FROM students ORDER BY roll_number ASC`
        );
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET student by roll number search
exports.searchByRoll = async (req, res) => {
    const { roll } = req.query;
    if (!roll) return res.status(400).json({ error: 'roll query param required' });

    try {
        const result = await db.query(
            `SELECT student_id, roll_number, first_name, last_name, email, status, admission_year
             FROM students WHERE UPPER(roll_number) LIKE UPPER($1) ORDER BY roll_number ASC`,
            [`%${roll}%`]
        );
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET full student list with enrolled courses (for modal)
exports.getStudentsWithCourses = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT
                s.student_id,
                s.roll_number,
                s.first_name,
                s.last_name,
                s.email,
                s.status,
                s.admission_year,
                COALESCE(
                    STRING_AGG(c.course_code || ' – ' || c.course_name, ', ' ORDER BY c.course_code),
                    'Not enrolled'
                ) AS courses_enrolled,
                COUNT(se.course_id) AS course_count
            FROM students s
            LEFT JOIN student_enrollments se ON s.student_id = se.student_id
            LEFT JOIN courses c ON se.course_id = c.course_id
            GROUP BY s.student_id, s.roll_number, s.first_name, s.last_name, s.email, s.status, s.admission_year
            ORDER BY s.roll_number ASC
        `);
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET all courses with enrolled student count (for modal)
exports.getCoursesWithStats = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT
                c.course_id,
                c.course_code,
                c.course_name,
                c.department,
                c.credits,
                COUNT(se.student_id) AS total_enrolled
            FROM courses c
            LEFT JOIN student_enrollments se ON c.course_id = se.course_id
            GROUP BY c.course_id, c.course_code, c.course_name, c.department, c.credits
            ORDER BY total_enrolled DESC, c.course_code ASC
        `);
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
