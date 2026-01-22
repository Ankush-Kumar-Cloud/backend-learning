// Core Module
const path = require('path');

// External Module
const express = require('express');

//Local Module
const storeRouter = require("./routes/storeRouter")
const hostRouter = require("./routes/hostRouter")


const { default: mongoose } = require('mongoose');







const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views');
app.use(express.urlencoded());
app.use(storeRouter);
app.use("/host", hostRouter);






const PORT = 3000;


const DB_Path = "mongodb+srv://Ankush-Cloud:<Ankush-Cloud>@ankush-cloud.qbqcebr.mongodb.net/airbnb";


mongoose.connect(DB_Path)
.then(()=>{
  console.log("MongoDb Connected Successfully")
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
    
  });


})
.catch((error)=>{
  console.log("Error 500 while Connecting Database"+ error)
})




