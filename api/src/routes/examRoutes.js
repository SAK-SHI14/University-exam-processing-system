const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const examListController = require('../controllers/examListController');

// GET all exams (for dropdowns)
router.get('/', examListController.getAllExams);

// GET all semesters
router.get('/semesters', examListController.getAllSemesters);

// GET Exam Schedule for a semester
router.get('/schedule/:semesterId', examController.getSchedule);

// CREATE Exam
router.post('/', examController.createExam);

// SCHEDULE Exam
router.post('/schedule', examController.scheduleExam);

module.exports = router;
