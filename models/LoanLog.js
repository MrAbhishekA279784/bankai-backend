const mongoose = require("mongoose");

const loanLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    income: Number,
    creditScore: Number,
    result: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("LoanLog", loanLogSchema);
