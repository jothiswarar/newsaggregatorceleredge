import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const newsApi = axios.create({
    baseURL: 'https://newsapi.org/v2',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.NEWS_API_KEY}`
    }
});

// Add response interceptor for error handling
newsApi.interceptors.response.use(
    (response) => response.data,
    (error) => {
        console.error('NewsAPI Error:', error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to fetch news');
    }
);

export const fetchTopHeadlines = (params = {}) => 
    newsApi.get('/top-headlines', { 
        params: { 
            language: 'en',
            pageSize: 20,
            ...params 
        } 
    });

export const searchNews = (query, params = {}) =>
    newsApi.get('/everything', {
        params: {
            q: query,
            language: 'en',
            pageSize: 20,
            sortBy: 'relevancy',
            ...params
        }
    });

export const getNewsByCategory = (category, params = {}) =>
    newsApi.get('/top-headlines', {
        params: {
            category,
            language: 'en',
            pageSize: 20,
            ...params
        }
    });

export default {
    fetchTopHeadlines,
    searchNews,
    getNewsByCategory
};