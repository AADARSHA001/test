const mongoose = require('mongoose');
const Product = require('../models/Product');
const Sale = require('../models/Sale');
const CreditCustomer = require('../models/CreditCustomer');

const generateInvoiceNo = () => `INV-${Date.now()}`;

const createBill = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { items, discount = 0, tax = 0, paymentMode, customerId } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Bill items are required' });
    }

    const saleItems = [];
    let subtotal = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId).session(session);
      if (!product) throw new Error(`Product not found for ID ${item.productId}`);
      if (product.stockQty < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      product.stockQty -= item.quantity;
      await product.save({ session });

      const lineTotal = product.sellPrice * item.quantity;
      subtotal += lineTotal;

      saleItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        unitPrice: product.sellPrice,
        lineTotal
      });
    }

    const total = subtotal - Number(discount) + Number(tax);

    let creditAmount = 0;
    let customer = null;

    if (paymentMode === 'credit') {
      if (!customerId) throw new Error('Customer is required for credit sale');
      customer = await CreditCustomer.findById(customerId).session(session);
      if (!customer) throw new Error('Credit customer not found');

      creditAmount = total;
      customer.outstandingBalance += total;
      if (customer.creditLimit > 0 && customer.outstandingBalance > customer.creditLimit) {
        throw new Error('Credit limit exceeded');
      }
      await customer.save({ session });
    }

    const sale = await Sale.create(
      [
        {
          invoiceNo: generateInvoiceNo(),
          items: saleItems,
          subtotal,
          discount,
          tax,
          total,
          paymentMode,
          customer: customer?._id,
          creditAmount,
          soldBy: req.user.id
        }
      ],
      { session }
    );

    await session.commitTransaction();
    res.status(201).json(sale[0]);
  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
};

module.exports = { createBill };
