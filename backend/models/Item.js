const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  itemName: { type: String, required: [true, 'Item name is required'], trim: true },
  description: { type: String, required: [true, 'Description is required'], trim: true },
  reportType: { type: String, required: true, enum: ['Lost', 'Found'] },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other']
  },
  location: { type: String, required: [true, 'Location is required'], trim: true },
  reportDate: { type: Date, required: [true, 'Report date is required'] },
  studentName: { type: String, required: [true, 'Student name is required'], trim: true },
  rollNumber: { type: String, required: [true, 'Roll number is required'], trim: true },
  contactEmail: {
    type: String,
    required: [true, 'Contact email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  status: { type: String, enum: ['Open', 'Claimed', 'Returned'], default: 'Open' }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
