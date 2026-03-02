const jwt = require('jsonwebtoken');

const generateToken = admin =>
  jwt.sign(
    { id: admin._id, email: admin.email, name: admin.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

module.exports = generateToken;
