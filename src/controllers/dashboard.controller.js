const Product = require('../models/Product');
const Sale = require('../models/Sale');
const Expense = require('../models/Expense');
const CreditCustomer = require('../models/CreditCustomer');

const getDashboard = async (req, res, next) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const [
      totalProducts,
      lowStockCount,
      todaySales,
      todayExpenses,
      creditOutstanding,
      categoryDistribution
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ $expr: { $lte: ['$stockQty', '$reorderLevel'] } }),
      Sale.aggregate([
        { $match: { createdAt: { $gte: todayStart } } },
        { $group: { _id: null, total: { $sum: '$total' }, invoices: { $sum: 1 } } }
      ]),
      Expense.aggregate([
        { $match: { date: { $gte: todayStart } } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]),
      CreditCustomer.aggregate([{ $group: { _id: null, total: { $sum: '$outstandingBalance' } } }]),
      Product.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }])
    ]);

    res.status(200).json({
      totalProducts,
      lowStockCount,
      todaySales: todaySales[0] || { total: 0, invoices: 0 },
      todayExpenses: todayExpenses[0]?.total || 0,
      creditOutstanding: creditOutstanding[0]?.total || 0,
      categoryDistribution
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
