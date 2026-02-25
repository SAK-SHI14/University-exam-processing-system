const db = require('../utils/db');

// GET dashboard stats
exports.getStats = async (req, res) => {
    try {
        const [students, courses, cgpaData, passData, semData] = await Promise.all([
            db.query('SELECT COUNT(*) FROM students'),
            db.query('SELECT COUNT(*) FROM courses'),
            db.query('SELECT AVG(cgpa) as avg_cgpa FROM cumulative_cgpa'),
            db.query(`SELECT COUNT(*) FILTER (WHERE letter_grade != 'F') AS passed, COUNT(*) AS total FROM course_grades`),
            db.query(`SELECT academic_year, term FROM semesters ORDER BY start_date DESC LIMIT 1`)
        ]);
        const totalStudents = parseInt(students.rows[0].count);
        const totalCourses = parseInt(courses.rows[0].count);
        const avgCgpa = parseFloat(cgpaData.rows[0].avg_cgpa || 0).toFixed(2);
        const passed = parseInt(passData.rows[0].passed || 0);
        const total = parseInt(passData.rows[0].total || 0);
        const passingRate = total > 0 ? Math.round((passed / total) * 100) : 0;
        const currentTerm = semData.rows[0] || { academic_year: '2025-2026', term: 'Winter' };
        res.status(200).json({ totalStudents, totalCourses, avgCgpa, passingRate, currentTerm });
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// GET top performers
exports.getSemesterToppers = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT s.first_name, s.last_name, s.roll_number, t.sgpa, sem.term, sem.academic_year
            FROM transcripts t
            JOIN students s ON t.student_id = s.student_id
            JOIN semesters sem ON t.semester_id = sem.semester_id
            ORDER BY t.sgpa DESC LIMIT 10
        `);
        res.status(200).json(result.rows);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// GET grade distribution across all course grades
exports.getGradeDistribution = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT letter_grade, COUNT(*) as count
            FROM course_grades
            GROUP BY letter_grade
            ORDER BY 
                CASE letter_grade
                    WHEN 'O'  THEN 1 WHEN 'A+' THEN 2 WHEN 'A' THEN 3
                    WHEN 'B+' THEN 4 WHEN 'B'  THEN 5 WHEN 'C' THEN 6
                    WHEN 'F'  THEN 7 ELSE 8 END
        `);
        res.status(200).json(result.rows);
    } catch (error) { res.status(500).json({ error: error.message }); }
};

// GET CGPA range distribution for histogram
exports.getCgpaDistribution = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT
                COUNT(*) FILTER (WHERE cgpa >= 9)   AS outstanding,
                COUNT(*) FILTER (WHERE cgpa >= 8 AND cgpa < 9) AS excellent,
                COUNT(*) FILTER (WHERE cgpa >= 7 AND cgpa < 8) AS good,
                COUNT(*) FILTER (WHERE cgpa >= 6 AND cgpa < 7) AS average,
                COUNT(*) FILTER (WHERE cgpa >= 5 AND cgpa < 6) AS below_avg,
                COUNT(*) FILTER (WHERE cgpa < 5)    AS poor
            FROM cumulative_cgpa
        `);
        res.status(200).json(result.rows[0]);
    } catch (error) { res.status(500).json({ error: error.message }); }
};
