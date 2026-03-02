const Sale = require('../models/Sale');

const listSales = async (req, res, next) => {
  try {
    const { date } = req.query;
    const filter = {};

    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      filter.createdAt = { $gte: start, $lt: end };
    }

    const sales = await Sale.find(filter)
      .populate('customer', 'name phone')
      .sort({ createdAt: -1 });

    res.status(200).json(sales);
  } catch (error) {
    next(error);
  }
};

const dailySummary = async (req, res, next) => {
  try {
    const summary = await Sale.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' }
          },
          invoiceCount: { $sum: 1 },
          grossSales: { $sum: '$total' },
          creditSales: { $sum: '$creditAmount' }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1, '_id.day': -1 } }
    ]);

    res.status(200).json(summary);
  } catch (error) {
    next(error);
  }
};

module.exports = { listSales, dailySummary };
