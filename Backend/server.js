const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const blogRoutes = require("./routes/blogRoutes");
app.use("/api/blogs", blogRoutes);

const subscriberRoutes = require("./routes/subscriberRoutes");
app.use("/api/subscribers", subscriberRoutes);

app.get("/", (req, res) => {
  res.send("DigitalBrosBlogs API is running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});