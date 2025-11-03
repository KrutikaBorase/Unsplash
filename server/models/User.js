const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  oauthProvider: {
    type: String,
    required: true,
    enum: ['google', 'facebook', 'github', 'demo'],
  },
  oauthId: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  displayName: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create a compound index for faster OAuth queries
userSchema.index({ oauthProvider: 1, oauthId: 1 }, { unique: true });

const User = mongoose.model('User', userSchema);

module.exports = User;
