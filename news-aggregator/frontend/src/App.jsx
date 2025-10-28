import React, { useState, useEffect } from "react";
import api from './utils/axios';
const categories = ["Technology", "Business", "Sports", "Entertainment", "Health"];

function App() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchHeadlines = async () => {
    setLoading(true);
    try {
      const data = await api.get('/news/top');
      console.log("API Response:", data);
      setArticles(data.articles);
    } catch (err) {
      console.error("Error fetching top headlines:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const searchNews = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await api.get(`/news/search?q=${query}`);
      console.log("Search API Response:", data);
      setArticles(data.articles);
    } catch (err) {
      console.error("Error searching news:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategory = async (category) => {
    setLoading(true);
    try {
      const data = await api.get(`/news/category/${category}`);
      setArticles(data.articles);
    } catch (err) {
      console.error(`Error fetching ${category} news:`, err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHeadlines();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🗞️ News Aggregator</h1>

      <form onSubmit={searchNews} className="flex justify-center mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for news..."
          className="w-1/2 p-2 border border-gray-400 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-r-md hover:bg-blue-700 transition-colors disabled:bg-blue-400"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <div className="flex justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => fetchCategory(cat.toLowerCase())}
            disabled={loading}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-1 rounded transition-colors disabled:bg-gray-100"
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, i) => (
          <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h2>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{article.source?.name}</span>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Read more →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;