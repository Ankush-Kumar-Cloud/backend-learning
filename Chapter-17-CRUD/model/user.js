
const mongoose = require('mongoose');
const mongodb = require('mongodb')

mongoose.connect("mongodb+srv://Ankush-Cloud:Ankush-Cloud@ankush-cloud.qbqcebr.mongodb.net/?appName=Ankush-Cloud")
.then(() =>{
  console.log("mongoose connected successfully");
})

.catch(() =>{
  console.log("the error while mongodb is connecting");
})


const userSchima = mongoose.Schema({
  image: String,
  email: String,
  name: String,

})


module.exports = mongoose.model('user', userSchima);;