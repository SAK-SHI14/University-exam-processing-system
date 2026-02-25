const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');

// ENTER Marks
router.post('/entry', resultController.enterMarks);

// LOCK Results
router.patch('/lock/:examId', resultController.lockResults);

module.exports = router;
