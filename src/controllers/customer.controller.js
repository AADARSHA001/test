const CreditCustomer = require('../models/CreditCustomer');

const createCustomer = async (req, res, next) => {
  try {
    const customer = await CreditCustomer.create(req.body);
    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
};

const listCustomers = async (req, res, next) => {
  try {
    const customers = await CreditCustomer.find().sort({ outstandingBalance: -1 });
    res.status(200).json(customers);
  } catch (error) {
    next(error);
  }
};

const settleCredit = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const customer = await CreditCustomer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    customer.outstandingBalance = Math.max(0, customer.outstandingBalance - Number(amount));
    await customer.save();
    res.status(200).json(customer);
  } catch (error) {
    next(error);
  }
};

module.exports = { createCustomer, listCustomers, settleCredit };
