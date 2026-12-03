const express = require("express");
const router = express.Router();
const requireAuth = require("../middlewares/requireAuth");

const {
  postArticle,
  getAllArticles,
  getArticleById,
  updateArticleById,
  deleteArticleById,
  searchArticles
} = require("../controllers/article.controller.js");

router.post("/articles", requireAuth, postArticle);
router.get("/articles", requireAuth, getAllArticles);
router.get("/articles/search", requireAuth, searchArticles);
router.get("/articles/:id", requireAuth, getArticleById);
router.put("/articles/:id", requireAuth, requireAuth, updateArticleById);
router.delete("/articles/:id", requireAuth, deleteArticleById);

module.exports = router;