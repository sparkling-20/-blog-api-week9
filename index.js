
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./database/connectDB.js");
const articleRoutes = require("./routes/article.route.js");
const userRoutes = require("./routes/user.route.js");
const logRequest = require("./middlewares/logger.js");
const errorhandler = require("./middlewares/errorhandler.js");

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use(logRequest);
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Blog API is running successfully!"
  });
});

app.use("/api", articleRoutes);
app.use("/api/auth", userRoutes);
app.use(errorhandler);

connectDB();

app.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`);
});
