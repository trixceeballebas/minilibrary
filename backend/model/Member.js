const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  emailAddress: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['reader', 'admin'], default: 'reader' }
}, { timestamps: true });

module.exports = mongoose.model('Member', MemberSchema);
