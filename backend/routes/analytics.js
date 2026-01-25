const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");
const authMiddleware = require("../middleware/authMiddleware");

// GET /api/analytics
router.get("/", authMiddleware, async (req, res) => {
  try {
    console.log("ANALYTICS HANDLER STARTED");

    // fetch user's expenses
    const expenses = await Expense.find({ userId: req.userId });

    // safety: no expenses
    if (!expenses || expenses.length === 0) {
      return res.json({
        categoryTotals: {},
        monthlyTotals: {},
        insight: "No expenses yet. Start adding expenses to see analytics."
      });
    }

    // ---------- CATEGORY TOTALS ----------
    const categoryTotals = {};
    expenses.forEach((e) => {
      categoryTotals[e.category] =
        (categoryTotals[e.category] || 0) + e.amount;
    });

    // ---------- MONTHLY TOTALS ----------
    const monthlyTotals = {};
    expenses.forEach((e) => {
      const month = new Date(e.createdAt).toLocaleString("default", {
        month: "short",
        year: "numeric"
      });
      monthlyTotals[month] =
        (monthlyTotals[month] || 0) + e.amount;
    });

    // ---------- SIMPLE ML INSIGHT ----------
    let maxCategory = "";
    let maxAmount = 0;

    for (let cat in categoryTotals) {
      if (categoryTotals[cat] > maxAmount) {
        maxAmount = categoryTotals[cat];
        maxCategory = cat;
      }
    }

    const insight = `You spend the most on ${maxCategory}`;

    console.log("ANALYTICS SENDING RESPONSE");

    res.json({
      categoryTotals,
      monthlyTotals,
      insight
    });

  } catch (error) {
    console.error("ANALYTICS ERROR:", error.message);
    res.status(500).json({
      message: "Failed to load analytics"
    });
  }
});

module.exports = router;
