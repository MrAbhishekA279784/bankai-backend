const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const { sendMessage } = require("../controllers/chatController");

/*
  Route:  POST /api/chat
  Access: Logged-in users only
  Role:   user (normal banking user)
*/

// Send chat message to LLM
router.post(
  "/",
  protect,              // JWT verify
  authorize("user"),    // Only normal users allowed
  sendMessage
);

module.exports = router;
