const Product = require('../models/Product');

const getAlerts = async (req, res, next) => {
  try {
    const expiryThreshold = new Date();
    expiryThreshold.setDate(expiryThreshold.getDate() + 15);

    const [lowStock, expiringSoon] = await Promise.all([
      Product.find({ $expr: { $lte: ['$stockQty', '$reorderLevel'] } }).sort({ stockQty: 1 }),
      Product.find({ expiryDate: { $exists: true, $ne: null, $lte: expiryThreshold } }).sort({ expiryDate: 1 })
    ]);

    res.status(200).json({ lowStock, expiringSoon });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAlerts };
