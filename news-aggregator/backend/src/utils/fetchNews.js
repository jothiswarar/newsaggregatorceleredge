import axios from 'axios';
import Sentiment from 'sentiment';
import nlp from 'compromise';
import Article from '../models/articleModel.js';

const sentiment = new Sentiment();

export const fetchNews = async (endpoint, params = {}) => {
  try {
    const response = await axios.get(`https://newsapi.org/v2/${endpoint}`, {
      params: {
        ...params,
        apiKey: process.env.NEWS_API_KEY
      }
    });
    return response.data.articles;
  } catch (error) {
    console.error('Error fetching news:', error);
    throw error;
  }
};

export const fetchAndAnalyzeNews = async (endpoint = 'top-headlines', params = { language: 'en', pageSize: 20 }) => {
  try {
    const articles = await fetchNews(endpoint, params);
    const savedArticles = [];

    for (const article of articles) {
      // Check for duplicates
      const existingArticle = await Article.findOne({ url: article.url });
      if (existingArticle) continue;

      // Analyze sentiment
      const text = `${article.title} ${article.description}`;
      const sentimentResult = sentiment.analyze(text);
      const sentimentCategory = sentimentResult.score > 0 ? 'positive' : 
                              sentimentResult.score < 0 ? 'negative' : 'neutral';

      // Extract keywords
      const keywords = nlp(text)
        .nouns()
        .out('array')
        .filter((word, index, self) => self.indexOf(word) === index);

      // Create and save article
      const newArticle = new Article({
        title: article.title,
        description: article.description,
        content: article.content,
        source: article.source.name,
        publishedAt: article.publishedAt,
        url: article.url,
        sentiment: sentimentCategory,
        keywords: keywords
      });

      await newArticle.save();
      savedArticles.push(newArticle);
    }

    return savedArticles;
  } catch (error) {
    console.error('Error fetching news:', error);
    throw error;
  }
};