const express = require('express');
const auth = require('../middleware/auth.middleware');
const { listSales, dailySummary } = require('../controllers/sales.controller');

const router = express.Router();

router.use(auth);
router.get('/', listSales);
router.get('/daily-summary', dailySummary);

module.exports = router;
