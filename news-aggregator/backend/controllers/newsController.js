import axios from "axios";
import Article from "../models/Article.js";
import analyzeSentiment from "../utils/sentimentAnalysis.js";
import extractKeywords from "../utils/keywordExtractor.js";

export const fetchAndStoreNews = async (req, res) => {
  try {
    const apiKey = process.env.NEWS_API_KEY;
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?language=en&pageSize=20&apiKey=${apiKey}`
    );

    const articles = response.data.articles;
    const savedArticles = [];

    for (const article of articles) {
      const sentiment = analyzeSentiment(article.title + " " + article.description);
      const keywords = extractKeywords(article.title + " " + article.description);

      const doc = new Article({
        title: article.title,
        description: article.description,
        content: article.content,
        source: article.source.name,
        publishedAt: article.publishedAt,
        url: article.url,
        sentiment,
        keywords
      });

      await doc.save();
      savedArticles.push(doc);
    }

    res.json({ message: "News fetched and stored successfully", count: savedArticles.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching or storing news" });
  }
};