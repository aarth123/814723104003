const mongoose = require("mongoose");
const vehicleSchema = new mongoose.Schema({
  vehicleId: { type: String, required: true },
  owner: { type: String, required: true },
  lastService: Date,
  nextService: Date,
  status: {
    type: String,
    default: "pending"
  }
}, { timestamps: true });
module.exports = mongoose.model("Vehicle", vehicleSchema);