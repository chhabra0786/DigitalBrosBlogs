const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    content: {
      type: String,
      required: true
    },

    author: {
      type: String,
      default: "Admin"
    },

    image: {
      type: String,   // we will store image URL here
      required: true
    },

    category: {
      type: String,
      default: "Music"
    }
  },
  {
    timestamps: true   // automatically adds createdAt & updatedAt
  }
);

module.exports = mongoose.model("Blog", blogSchema);