const express = require("express");
const router = express.Router();

const { getMetrics } = require("../controllers/dashboardController");
const protect = require("../middleware/authMiddleware");

// ===============================
// 📊 Dashboard Metrics Route
// ===============================
// URL: GET /api/dashboard/metrics
// Access: Protected (JWT required)
// ===============================

router.get("/metrics", protect, getMetrics);

module.exports = router;
