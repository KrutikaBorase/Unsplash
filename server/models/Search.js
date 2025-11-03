const mongoose = require('mongoose');

const searchSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  term: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

// Create compound index for user searches
searchSchema.index({ userId: 1, timestamp: -1 });

const Search = mongoose.model('Search', searchSchema);

module.exports = Search;
