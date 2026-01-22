const express = require('express');
const carRouters = require('./Routes/CarRouter');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use(carRouters)

app.get('/', async(req, res)=>{
  res.send("In this tutorial i'm learning CRUD operation in Backend")
})







mongoose.connect("mongodb+srv://ankushkumary393:ankushkumary393@cluster0.ctfl4af.mongodb.net/Car")

.then(()=>{
  console.log("Mongoose Connected Successfully")

  const PORT = 3000;
  app.listen(PORT, () =>{
  console.log(`Server is running on http://localhost:${PORT}`)
})
})
.catch((error)=>{
  console.log(`error while connecting database: ${error}`);
});

