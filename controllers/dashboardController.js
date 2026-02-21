const ChatLog = require("../models/ChatLog");
const LoanLog = require("../models/LoanLog");
const Alert = require("../models/Alert");

exports.getMetrics = async (req, res) => {
  try {
    /* ===========================
       🔹 LLM METRICS
    ============================ */

    const totalChats = await ChatLog.countDocuments();

    const totalTokensData = await ChatLog.aggregate([
      {
        $group: {
          _id: null,
          totalTokens: { $sum: "$tokensUsed" }
        }
      }
    ]);

    const avgLatencyData = await ChatLog.aggregate([
      {
        $group: {
          _id: null,
          avgLatency: { $avg: "$latency" }
        }
      }
    ]);

    const hallucinationCount = await ChatLog.countDocuments({
      hallucinationFlag: true
    });

    const totalTokens = totalTokensData[0]?.totalTokens || 0;
    const avgLatency = avgLatencyData[0]?.avgLatency || 0;

    const hallucinationRate =
      totalChats > 0
        ? ((hallucinationCount / totalChats) * 100).toFixed(2)
        : 0;

    /* ===========================
       🔹 LOAN METRICS
    ============================ */

    const totalLoans = await LoanLog.countDocuments();

    const avgApprovalData = await LoanLog.aggregate([
      {
        $group: {
          _id: null,
          avgApproval: { $avg: "$result" }
        }
      }
    ]);

    const avgApproval = avgApprovalData[0]?.avgApproval || 0;

    /* ===========================
       🔹 ALERT METRICS
    ============================ */

    const activeAlerts = await Alert.countDocuments({
      resolved: false
    });

    /* ===========================
       🔹 FINAL RESPONSE
    ============================ */

    res.status(200).json({
      llmMetrics: {
        totalChats,
        totalTokens,
        avgLatency,
        hallucinationRate
      },
      loanMetrics: {
        totalLoans,
        avgApproval
      },
      alerts: {
        activeAlerts
      }
    });

  } catch (error) {
    console.error("Dashboard Metrics Error:", error);
    res.status(500).json({
      message: "Failed to fetch metrics"
    });
  }
};
