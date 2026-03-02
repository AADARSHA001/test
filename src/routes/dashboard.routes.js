const express = require('express');
const auth = require('../middleware/auth.middleware');
const { getDashboard } = require('../controllers/dashboard.controller');

const router = express.Router();

router.use(auth);
router.get('/', getDashboard);

module.exports = router;
