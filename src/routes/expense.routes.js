const express = require('express');
const auth = require('../middleware/auth.middleware');
const { createExpense, listExpenses } = require('../controllers/expense.controller');

const router = express.Router();

router.use(auth);
router.post('/', createExpense);
router.get('/', listExpenses);

module.exports = router;
