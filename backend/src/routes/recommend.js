const express = require('express');
const router = express.Router();
const { createRecommendation, getHistory } = require('../controllers/recommendController');
const { authMiddleware } = require('../middleware/auth');

router.post('/', createRecommendation);
router.get('/history', authMiddleware, getHistory);

module.exports = router;
