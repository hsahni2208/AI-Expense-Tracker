const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES (ORDER MATTERS)
const authRoutes = require("./routes/auth");
const expenseRoutes = require("./routes/expense");
const analyticsRoutes = require("./routes/analytics");

// REGISTER ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/analytics", analyticsRoutes);

// ROOT TEST
app.get("/", (req, res) => {
  res.send("Server is running");
});

// DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// START SERVER (LAST)
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
