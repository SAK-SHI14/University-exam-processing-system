const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/stats', dashboardController.getStats);
router.get('/toppers', dashboardController.getSemesterToppers);
router.get('/grade-distribution', dashboardController.getGradeDistribution);
router.get('/cgpa-distribution', dashboardController.getCgpaDistribution);

module.exports = router;
