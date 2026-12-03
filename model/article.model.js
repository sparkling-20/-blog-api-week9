
const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 5,
    trim: true
  },
  content: {
    type: String,
    required: true,
    minlength: 20,
    trim: true
  },
  
  author: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "user",
  required: true
  },

  category: {
    type: String,
    required: true,
    trim: true
  },
  tags: {
    type: [String],
    default: []
  },
  status: {
    type: String,
    enum: ["draft", "published"],
    default: "draft"
  }
}, { timestamps: true });

articleSchema.index({
  title: "text",
  content: "text",
  category: "text",
  tags: "text"
});

const Article = mongoose.model("Article", articleSchema);

module.exports = Article;
