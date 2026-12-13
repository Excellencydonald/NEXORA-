
const express = require("express");
const router = express.Router();
const { query } = require("../config/database");

router.get("/", async (req, res) => {
  try {
    await query("SELECT 1");

    res.status(200).json({
      success: true,
      service: "NEXORA Backend",
      status: "healthy",
      database: "connected",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Database health check failed:", error.message);

    res.status(503).json({
      success: false,
      service: "NEXORA Backend",
      status: "unavailable",
      database: "disconnected"
    });
  }
});

module.exports = router;
