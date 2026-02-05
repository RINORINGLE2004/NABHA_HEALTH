const express = require('express');
const router = express.Router();
const { analyzeSymptoms, getRecentReports } = require('../controllers/predictionController');

router.post('/', analyzeSymptoms);
router.get('/reports', getRecentReports);

module.exports = router;
