const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  level: { type: String, default: 'info' },
  message: { type: String },
  meta: { type: Object }
}, { timestamps: true });

module.exports = mongoose.model('Log', LogSchema);
