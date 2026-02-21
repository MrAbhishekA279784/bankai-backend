const ChatLog = require("../models/ChatLog");
const LoanLog = require("../models/LoanLog");

const calculateMetrics = async () => {

  // LLM metrics
  const totalChats = await ChatLog.countDocuments();

  const tokenData = await ChatLog.aggregate([
    { $group: { _id: null, totalTokens: { $sum: "$tokensUsed" } } }
  ]);

  const latencyData = await ChatLog.aggregate([
    { $group: { _id: null, avgLatency: { $avg: "$latency" } } }
  ]);

  const hallucinations = await ChatLog.countDocuments({ hallucinationFlag: true });

  const totalTokens = tokenData[0]?.totalTokens || 0;
  const avgLatency = latencyData[0]?.avgLatency || 0;

  const hallucinationRate =
    totalChats > 0
      ? ((hallucinations / totalChats) * 100).toFixed(2)
      : 0;

  // Loan metrics
  const totalLoans = await LoanLog.countDocuments();

  const avgApprovalData = await LoanLog.aggregate([
    { $group: { _id: null, avgApproval: { $avg: "$result" } } }
  ]);

  const avgApproval = avgApprovalData[0]?.avgApproval || 0;

  return {
    llmMetrics: {
      totalChats,
      totalTokens,
      avgLatency,
      hallucinationRate
    },
    loanMetrics: {
      totalLoans,
      avgApproval
    }
  };
};

module.exports = calculateMetrics;
