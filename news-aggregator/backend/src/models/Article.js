import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  content: String,
  url: String,
  urlToImage: String,
  source: {
    type: String,
    required: true
  },
  publishedAt: {
    type: Date,
    required: true
  },
  sentiment: {
    type: String,
    enum: ['positive', 'neutral', 'negative'],
    required: true
  },
  sentimentScore: Number,
  keywords: [String],
  category: String
}, {
  timestamps: true
});

export default mongoose.model('Article', articleSchema);