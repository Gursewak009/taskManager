// const mongoose = require('mongoose');
import mongoose from "mongoose";
const roleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }
});

module.exports = mongoose.model('Role', roleSchema);