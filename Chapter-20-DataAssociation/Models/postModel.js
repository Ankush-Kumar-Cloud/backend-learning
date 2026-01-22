const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    postdata: {
      type: String,
      required: true,
      trim: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user"
    },
    date: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true } // ⭐ best practice
);

module.exports = mongoose.model("Post", postSchema);
