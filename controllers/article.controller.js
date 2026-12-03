
const Joi = require("joi");
const ArticleModel = require("../model/article.model.js");

const articleSchema = Joi.object({
  title: Joi.string().min(5).required(),
  content: Joi.string().min(20).required(),
  category: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).optional(),
  status: Joi.string().valid("draft", "published").optional()
});

const updateSchema = Joi.object({
  title: Joi.string().min(5).required(),
  content: Joi.string().min(20).required(),
  category: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).optional(),
  status: Joi.string().valid("draft", "published").optional()
});

const postArticle = async (req, res, next) => {
  try {
    const { error, value } = articleSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: "Please provide valid article details",
        error: error.details[0].message
      });
    }

    const { title, content, category, tags, status } = value;

    const newArticle = new ArticleModel({
      title,
      content,
      author: req.user.userId,
      category,
      tags,
      status
    });

    await newArticle.save();

    return res.status(201).json({
      message: "Article created successfully",
      data: newArticle
    });
  } catch (error) {
    next(error);
  }
};

const getAllArticles = async (req, res, next) => {
  try {
    const { limit = 10, page = 1 } = req.query;

    const skip = (page - 1) * limit;

    const articles = await ArticleModel.find({})
      .populate("author", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      message: "Articles fetched successfully",
      data: articles
    });
  } catch (error) {
    next(error);
  }
};

const getArticleById = async (req, res, next) => {
  try {
    const article = await ArticleModel.findById(req.params.id)
  .populate("author", "name email");

    if (!article) {
      return res.status(404).json({
        message: "Article not found"
      });
    }

    return res.status(200).json({
      message: "Article fetched successfully",
      data: article
    });
  } catch (error) {
    next(error);
  }
};

const updateArticleById = async (req, res, next) => {
  try {
    const { error, value } = updateSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: "Invalid article details",
        error: error.details[0].message
      });
    }

    const article = await ArticleModel.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: "Article not found"
      });
    }

    if (article.author.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        message: "You are not authorized to update this article"
      });
    }

    const updatedArticle = await ArticleModel.findByIdAndUpdate(
      req.params.id,
      value,
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    return res.status(200).json({
      message: "Article updated successfully",
      data: updatedArticle
    });
  } catch (error) {
    next(error);
  }
};

const deleteArticleById = async (req, res, next) => {
  try {
    const article = await ArticleModel.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: "Article not found"
      });
    }

    if (article.author.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        message: "You are not authorized to delete this article"
      });
    }

    await ArticleModel.findByIdAndDelete(req.params.id);

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const searchArticles = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Please provide a search keyword"
      });
    }

const articles = await ArticleModel.find({
      $text: { $search: q.trim() }
    }).populate("author", "name email");;

    return res.status(200).json({
      count: articles.length,
      articles
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postArticle,
  getAllArticles,
  getArticleById,
  updateArticleById,
  deleteArticleById,
  searchArticles
};