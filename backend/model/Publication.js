const mongoose = require('mongoose');

const PublicationSchema = new mongoose.Schema({
  headline: { type: String, required: true },
  writer: String,
  summary: String
}, { timestamps: true });

module.exports = mongoose.model('Publication', PublicationSchema);
