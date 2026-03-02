const express = require('express');
const auth = require('../middleware/auth.middleware');
const { createCustomer, listCustomers, settleCredit } = require('../controllers/customer.controller');

const router = express.Router();

router.use(auth);
router.post('/', createCustomer);
router.get('/', listCustomers);
router.patch('/:id/settle', settleCredit);

module.exports = router;
