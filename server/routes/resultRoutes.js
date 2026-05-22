const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const { getMyResults, getResultById } = require('../controllers/resultController');

router.get('/my', protect, getMyResults);
router.get('/:id', protect, getResultById);

module.exports = router;
