import express from "express";
import axios from "axios";

const router = express.Router();

// ✅ Test route: health check
router.get("/ping", (req, res) => {
  res.json({ message: "Backend is running fine 🚀" });
});

// ✅ Test route: fetch top headlines
router.get("/top", async (req, res) => {
  try {
    const response = await axios.get(`https://newsapi.org/v2/top-headlines?country=us&pageSize=5&apiKey=${process.env.NEWS_API_KEY}`);
    res.json(response.data.articles);
  } catch (error) {
    console.error("Error fetching top headlines:", error.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

// ✅ Test route: search for keyword
router.get("/search", async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Please provide a search query" });

  try {
    const response = await axios.get(`https://newsapi.org/v2/everything?q=${q}&language=en&pageSize=5&apiKey=${process.env.NEWS_API_KEY}`);
    res.json(response.data.articles);
  } catch (error) {
    console.error("Error searching news:", error.message);
    res.status(500).json({ error: "Failed to fetch search results" });
  }
});

export default router;
