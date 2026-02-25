const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/studentController');

router.get('/search', ctrl.searchByRoll);
router.get('/full-list', ctrl.getStudentsWithCourses);
router.get('/courses-list', ctrl.getCoursesWithStats);
router.get('/', ctrl.getAllStudents);

module.exports = router;
