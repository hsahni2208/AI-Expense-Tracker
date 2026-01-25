const express = require("express");
const router = express.Router();
const { exec } = require("child_process");
const path = require("path");
const Expense = require("../models/Expense");
const authMiddleware = require("../middleware/authMiddleware");

function predictCategory(description) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(__dirname, "../../ml/predict.py");
    // Sanitize: Remove characters that could break the shell command
    const sanitizedDesc = description.replace(/[^a-zA-Z0-9 ]/g, "");

    // Using "python3" is usually safer on Linux/Mac servers
    exec(`python3 "${scriptPath}" "${sanitizedDesc}"`, (error, stdout, stderr) => {
      if (error) {
        console.error("ML Script Error:", stderr);
        return resolve("General"); // Fallback category if ML fails
      }
      resolve(stdout.trim());
    });
  });
}

// CREATE
router.post("/", authMiddleware, async (req, res) => {
  const { amount, description } = req.body;
  try {
    const category = await predictCategory(description);
    const expense = new Expense({
      userId: req.userId, // FIXED: Changed from 'user' to 'userId'
      amount,
      category,
      description
    });
    await expense.save();
    res.status(201).json({ message: "Expense added", expense });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL FOR USER
router.get("/", authMiddleware, async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.userId }) // FIXED: Changed from 'user'
      .sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId // FIXED: Changed from 'user'
    });
    if (!expense) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;