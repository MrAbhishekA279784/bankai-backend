const Alert = require("../models/Alert");
const calculateMetrics = require("./metricsService");

const checkAndGenerateAlerts = async () => {

  const metrics = await calculateMetrics();

  const alerts = [];

  // High hallucination alert
  if (metrics.llmMetrics.hallucinationRate > 15) {
    alerts.push({
      title: "High Hallucination Rate",
      message: "LLM hallucination rate exceeded safe threshold.",
      severity: "high",
      category: "LLM"
    });
  }

  // High latency alert
  if (metrics.llmMetrics.avgLatency > 2000) {
    alerts.push({
      title: "High Latency Detected",
      message: "Average LLM response latency is too high.",
      severity: "medium",
      category: "LLM"
    });
  }

  // Low approval alert (example logic)
  if (metrics.loanMetrics.avgApproval < 0.4) {
    alerts.push({
      title: "Loan Approval Drop",
      message: "Loan approval rate has dropped significantly.",
      severity: "medium",
      category: "ML"
    });
  }

  // Save alerts to DB
  for (let alert of alerts) {
    await Alert.create(alert);
  }

  return alerts;
};

module.exports = checkAndGenerateAlerts;
