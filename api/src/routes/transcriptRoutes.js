const express = require('express');
const router = express.Router();
const transcriptController = require('../controllers/transcriptController');

// GET Transcript for Student
router.get('/:studentId', transcriptController.getTranscript);

// GET Top Performers
router.get('/analytics/toppers/:semesterId', transcriptController.getToppers);

module.exports = router;
