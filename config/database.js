// config/database.js
const mongoose = require('mongoose');

const connectDB = async (opts = {}) => {
  const {
    uri = process.env.MONGO_URI,
    retries = 3,
    retryDelayMs = 2000
  } = opts;

  if (!uri) {
    throw new Error('MONGO_URI is not set in environment variables');
  }

  let attempts = 0;
  while (attempts <= retries) {
    try {
      attempts++;
      const conn = await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        // add other options if needed
      });
      console.log(`MongoDB connected: ${conn.connection.host}`);
      // attach listeners to log runtime errors
      mongoose.connection.on('error', err => {
        console.error('⚠️ MongoDB runtime error:', err);
      });
      mongoose.connection.on('disconnected', () => {
        console.warn('⚠️ MongoDB disconnected');
      });
      return conn;
    } catch (err) {
      console.error(`MongoDB connection attempt ${attempts} failed:`, err && (err.message || err));
      if (attempts > retries) {
        // rethrow so caller can decide (or process.exit)
        throw err;
      }
      console.log(`Retrying in ${retryDelayMs}ms...`);
      await new Promise(r => setTimeout(r, retryDelayMs));
    }
  }
};

module.exports = connectDB;
