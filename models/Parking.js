const mongoose = require("mongoose");

const parkingSchema = new mongoose.Schema({
  lotId: {
    type: String,
    default: "A1"
  },
  slots: {
    type: [Boolean], // [true, false, true, false]
    required: true,
    default: [false, false, false, false]
  }
}, { timestamps: true });

module.exports = mongoose.model("Parking", parkingSchema);