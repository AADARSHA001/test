const Expense = require('../models/Expense');

const createExpense = async (req, res, next) => {
  try {
    const expense = await Expense.create({ ...req.body, createdBy: req.user.id });
    res.status(201).json(expense);
  } catch (error) {
    next(error);
  }
};

const listExpenses = async (req, res, next) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    next(error);
  }
};

module.exports = { createExpense, listExpenses };
