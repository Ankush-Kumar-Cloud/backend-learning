const mongoose = require('mongoose')



const userSchema = mongoose.Schema(
  {
    userName:{
      type: String,
      require: true,
    },

    email:{
      type: String,
      required: true,
      lowerCase: true
    },

    password: {
      type: String,
      required: true,
    },

    age: {
      type: Number
    }
  }
)

module.exports = mongoose.model("user", userSchema)




const DB_path = "mongodb+srv://ankushkumary393:ankushkumary393@cluster0.ctfl4af.mongodb.net/User?appName=Cluster0";
mongoose.connect(DB_path).then(() =>{
  console.log("Mongoose connected successfully")
}).catch((error) =>{
  console.log("Error while connecting Database"+ error)
})