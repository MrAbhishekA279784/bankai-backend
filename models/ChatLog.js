const mongoose = require("mongoose");

const chatLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    modelType: {
      type: String,
      default: "LLM",
    },

    prompt: {
      type: String,
      required: true,
    },

    response: {
      type: String,
      required: true,
    },

    tokensUsed: {
      type: Number,
      default: 0,
    },

    latency: {
      type: Number, // in milliseconds
      default: 0,
    },

    cost: {
      type: Number,
      default: 0,
    },

    hallucinationFlag: {
      type: Boolean,
      default: false,
    },

    errorFlag: {
      type: Boolean,
      default: false,
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ChatLog", chatLogSchema);
