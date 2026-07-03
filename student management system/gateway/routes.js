const express = require("express");
const axios = require("axios");

const router = express.Router();

// Forward Auth Requests
router.use("/auth", async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `http://localhost:5001${req.originalUrl}`,
      data: req.body,
    });

    res.status(response.status).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: "Auth Service Error",
      error: error.response?.data || error.message,
    });
  }
});

// Forward Student Requests
router.use("/students", async (req, res) => {
  try {
    const response = await axios({
      method: req.method,
      url: `http://localhost:5002${req.originalUrl}`,
      data: req.body,
    });

    res.status(response.status).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: "Student Service Error",
      error: error.response?.data || error.message,
    });
  }
});

module.exports = router;