import Article from '../models/articleModel.js';
import { fetchAndAnalyzeNews } from '../utils/fetchNews.js';

// Fetch and store top headlines
export const getTopHeadlines = async (req, res) => {
  try {
    const articles = await fetchAndAnalyzeNews('top-headlines', { 
      country: req.query.country || 'us',
      category: req.query.category,
      pageSize: req.query.pageSize || 20
    });
    res.json({ message: "News fetched and stored successfully", articles });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: "Failed to fetch news" });
  }
};

// Search news
export const searchNews = async (req, res) => {
  try {
    const { q, from, to, sortBy } = req.query;
    if (!q) {
      return res.status(400).json({ error: "Search query is required" });
    }

    const articles = await fetchAndAnalyzeNews('everything', {
      q,
      from,
      to,
      sortBy: sortBy || 'publishedAt',
      pageSize: req.query.pageSize || 20
    });
    res.json({ articles });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: "Failed to search news" });
  }
};

// Get news by category
export const getNewsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    if (!category) {
      return res.status(400).json({ error: "Category is required" });
    }

    // Validate category
    const validCategories = ['business', 'entertainment', 'general', 'health', 'science', 'sports', 'technology'];
    if (!validCategories.includes(category.toLowerCase())) {
      return res.status(400).json({ error: "Invalid category" });
    }

    const articles = await fetchAndAnalyzeNews('top-headlines', {
      category: category.toLowerCase(),
      country: 'us',
      pageSize: 20
    });
    res.json({ articles });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: "Failed to fetch category news" });
  }
};

// Get top topics
export const getTopics = async (req, res) => {
  try {
    const articles = await Article.find({});
    const keywordCount = {};

    articles.forEach(article => {
      article.keywords.forEach(keyword => {
        keywordCount[keyword] = (keywordCount[keyword] || 0) + 1;
      });
    });

    const topics = Object.entries(keywordCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([topic, count]) => ({ topic, count }));

    res.json(topics);
  } catch (error) {
    res.status(500).json({ error: "Failed to get topics" });
  }
};

// Get sentiment summary
export const getSentimentSummary = async (req, res) => {
  try {
    const articles = await Article.find({});
    const summary = { positive: 0, neutral: 0, negative: 0 };

    articles.forEach(article => {
      summary[article.sentiment] = (summary[article.sentiment] || 0) + 1;
    });

    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: "Failed to get sentiment summary" });
  }
};

// Get source stats
export const getSourceStats = async (req, res) => {
  try {
    const articles = await Article.find({});
    const sourceStats = {};

    articles.forEach(article => {
      if (!sourceStats[article.source]) {
        sourceStats[article.source] = { count: 0, sentiments: { positive: 0, neutral: 0, negative: 0 } };
      }
      sourceStats[article.source].count++;
      sourceStats[article.source].sentiments[article.sentiment]++;
    });

    const stats = Object.entries(sourceStats).map(([source, data]) => ({
      source,
      articleCount: data.count,
      sentimentBreakdown: data.sentiments
    }));

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: "Failed to get source stats" });
  }
};