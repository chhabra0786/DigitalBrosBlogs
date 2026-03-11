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

app.get("/", (req, res) => {
  res.send("Server running");
});
const subscriberRoutes = require("./routes/subscriberRoutes");
app.use("/api/subscribers", subscriberRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});