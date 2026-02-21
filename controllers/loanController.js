const LoanLog = require("../models/LoanLog");

exports.predictLoan = async (req, res) => {
  const { income, creditScore } = req.body;

  let probability = 0.3;

  if (income > 50000 && creditScore > 700) probability = 0.85;

  const log = await LoanLog.create({
    userId: req.user.id,
    income,
    creditScore,
    result: probability,
  });

  res.json({ approvalProbability: probability });
};
