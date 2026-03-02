const express = require('express');
const auth = require('../middleware/auth.middleware');
const { createBill } = require('../controllers/billing.controller');

const router = express.Router();

router.use(auth);
router.post('/', createBill);

module.exports = router;
