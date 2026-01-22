//External Module
const express = require('express');

//Local Module
const requestHandler = require('./user');


const app = express();

app.use("/",(req, res, next)=>{
  console.log("Came in first middleware", req.url, req.method);
  //res.send("<p>Welcome to complete coding NodeJs searies<p>")
  next();
});


app.use("/submit-details", (req, res, next)=>{
  console.log("Came in 2nd middleware", req.url, req.method);
  res.send("<p>Welcome to complete coding NodeJs searies<p>")
})

app.use("/",(req, res, next)=>{
  console.log("Came in 3rd middleware", req.url, req.method);
  res.send("<p>Welcome to complete coding NodeJs searies the topic namae is Express app.js<p>")
})


const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});