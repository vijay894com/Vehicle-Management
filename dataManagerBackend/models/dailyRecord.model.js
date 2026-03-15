const mongoose = require("mongoose");

const dailyRecordSchema = new mongoose.Schema(
  {
    date: { type: Date, default: Date.now },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      required: true,
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },
    dieselSpent: { type: Number, default: 0 },
    billAmount: { type: Number, default: 0 },
    pendingBill: { type: Number, default: 0 },
    attendance: { type: Boolean, default: true },

    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("dailyModel", dailyRecordSchema);
