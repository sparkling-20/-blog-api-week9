const express = require("express");
const router = express.Router();

const {
  postArticle,
  getAllArticles,
  getArticleById,
  updateArticleById,
  deleteArticleById,
  searchArticles
} = require("../controllers/article.controller.js");

router.post("/articles", postArticle);
router.get("/articles", getAllArticles);
router.get("/articles/search", searchArticles);
router.get("/articles/:id", getArticleById);
router.put("/articles/:id", updateArticleById);
router.delete("/articles/:id", deleteArticleById);

module.exports = router;