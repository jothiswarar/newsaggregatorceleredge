import express from 'express';
import { 
  getTopHeadlines,
  searchNews,
  getNewsByCategory,
  getTopics,
  getSentimentSummary,
  getSourceStats 
} from '../controllers/newsController.js';

const router = express.Router();

// News fetching routes
router.get('/top', getTopHeadlines);
router.get('/search', searchNews);
router.get('/category/:category', getNewsByCategory);

// Analysis routes
router.get('/topics', getTopics);
router.get('/sentiment-summary', getSentimentSummary);
router.get('/source-stats', getSourceStats);

export default router;