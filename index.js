const express = require("express");
const cors = require("cors");
require("dotenv").config();
const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/movies", movieRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Movie API is running",
  });
});

const PORT = process.env.PORT || 5060;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
