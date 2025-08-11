const mongoose = require('mongoose');

const BlastHistorySchema = new mongoose.Schema({
  numbers: [String],
  message: String,
  results: Array,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('BlastHistory', BlastHistorySchema);
