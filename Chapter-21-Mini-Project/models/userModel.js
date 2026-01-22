const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
 

  age: {
    type: Number,

  },

  password: {
    type: String,
    required: true
  },
  profilepic: {
    type: String,
    default: "images.png"
  },

  posts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "post"
    }]
})


module.exports = mongoose.model("user", userSchema);