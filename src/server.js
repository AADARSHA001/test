require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const seedDefaultAdmin = require('./utils/seedAdmin');

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB();
  await seedDefaultAdmin();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
})();
