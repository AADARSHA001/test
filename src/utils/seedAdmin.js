const Admin = require('../models/Admin');

const seedDefaultAdmin = async () => {
  const email = 'admin@shop.com';
  const existing = await Admin.findOne({ email });
  if (!existing) {
    await Admin.create({
      name: 'Default Admin',
      email,
      password: 'admin123'
    });
    console.log('Default admin seeded: admin@shop.com / admin123');
  }
};

module.exports = seedDefaultAdmin;
