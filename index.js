
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./database/connectDB.js");
const articleRoutes = require("./routes/article.route.js");
const logRequest = require("./middlewares/logger.js");
const errorhandler = require("./middlewares/errorhandler.js");

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());

app.use(logRequest);


app.use("/api", articleRoutes);
app.use(errorhandler);

connectDB();

app.listen(PORT, () => {
  console.log(`server is listening on port ${PORT}`);
});
