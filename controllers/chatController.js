const ChatLog = require("../models/ChatLog");
const callGemini = require("../services/geminiService");

// Simple hallucination detection logic
const detectHallucination = (response) => {
  if (!response || response.length < 10) return true;
  if (response.toLowerCase().includes("i am not sure")) return true;
  return false;
};

exports.sendMessage = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: "Prompt is required" });
    }

    const startTime = Date.now();

    const geminiResponse = await callGemini(prompt);

    const endTime = Date.now();
    const latency = endTime - startTime;

    // Rough token estimation
    const tokensUsed = Math.ceil((prompt.length + geminiResponse.length) / 4);

    // Simple cost calculation example
    const cost = tokensUsed * 0.000002;

    const hallucinationFlag = detectHallucination(geminiResponse);

    await ChatLog.create({
      userId: req.user.id,
      modelType: "LLM",
      prompt,
      response: geminiResponse,
      tokensUsed,
      latency,
      cost,
      hallucinationFlag,
      errorFlag: false
    });

    res.json({
      response: geminiResponse,
      latency,
      tokensUsed,
      cost,
      hallucinationFlag
    });

  } catch (error) {
    console.error(error);

    await ChatLog.create({
      userId: req.user?.id,
      modelType: "LLM",
      prompt: req.body.prompt,
      response: "Error",
      tokensUsed: 0,
      latency: 0,
      cost: 0,
      hallucinationFlag: false,
      errorFlag: true
    });

    res.status(500).json({ message: "Chat failed" });
  }
};
