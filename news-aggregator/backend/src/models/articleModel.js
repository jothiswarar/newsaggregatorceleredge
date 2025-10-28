import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  description: String,
  content: String,
  source: { 
    type: String, 
    required: true 
  },
  publishedAt: { 
    type: Date, 
    required: true 
  },
  url: { 
    type: String, 
    required: true,
    unique: true 
  },
  sentiment: String,
  keywords: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Article', articleSchema);