const app = require('../src/app');
const { connectDB } = require('../src/db');
const mongoose = require('mongoose');

let ready;
module.exports = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    ready ??= connectDB(process.env.MONGODB_URI, 1)
      .catch(err => console.error('Database connection failed:', err.name))
      .finally(() => { ready = undefined; });
    await ready;
  }
  return app(req, res);
};
