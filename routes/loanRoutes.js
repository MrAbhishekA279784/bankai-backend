const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const { predictLoan } = require("../controllers/loanController");

/*
  Route: POST /api/loan/predict
  Access: Logged-in users only
  Role: user
*/

// Loan prediction route
router.post(
  "/predict",
  protect,          // JWT verify karega
  authorize("user"), // Sirf normal user access karega
  predictLoan
);

module.exports = router;
