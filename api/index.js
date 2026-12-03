const app = require('../src/app');
const { connectDB } = require('../src/db');

let ready;
module.exports = async (req, res) => {
  try {
    ready ??= connectDB(process.env.MONGODB_URI).catch(err => {
      ready = undefined;
      throw err;
    });
    await ready;
    return app(req, res);
  } catch (err) {
    console.error("Database connection failed", { name: err?.name, code: typeof err?.code === "number" ? err.code : undefined, uriPresent: Boolean(process.env.MONGODB_URI), uriSchemeValid: /^mongodb(?:\+srv)?:\/\//.test(process.env.MONGODB_URI || "") });
    return res.status(503).json({ error: 'Database unavailable' });
  }
};
