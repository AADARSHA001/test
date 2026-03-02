const express = require('express');
const auth = require('../middleware/auth.middleware');
const { getAlerts } = require('../controllers/alert.controller');

const router = express.Router();

router.use(auth);
router.get('/', getAlerts);

module.exports = router;
