// External Module
const express = require('express');
const bodyParse = require('body-parser');

const app = express();

app.use((req, res, next)=>{
  if (req.path === '/favicon.ico') {
    return next();
  }
  console.log("First Dummy Middleware", req.path, req.method);
  next();
})

app.use((req, res, next)=>{
  console.log("Second Dummy Middleware",  req.path, req.method);
  next();
})

// app.use((req, res, next)=>{
//   console.log("Third Dummy Middleware",  req.path, req.method);
//   res.send("<h1>Welcome to complete Coding</h1>")

// app.use("/Contact-Us", (req,res, next)=>{
//   console.log("5th Middleware", req.path, req.method);
//   res.send(`<h1>5th Middleware is running ${req.path}</h1>
//     <form action="/Contact-Us" method="POST">
//       <input type="text" name="name" placeholder="Enter your name" />
//       <input type="text" name="email" placeholder="Enter your Email" /> 
//       <button type="submit">Submit</button>
//     </form>`);
// })



app.post("/Contact-Us",(req, res, next)=>{
  console.log("First handling", req.url, req.method, req.body);
  next();
})



app.use(bodyParse.urlencoded());


app.post("/Contact-Us",(req, res, next)=>{
  console.log("Handling /contact-us for POST",  req.url, req.method, req.body);
  res.send(`<h1>We will Contact you Shortl</h1>`);
})

const PORT = 3000;
app.listen(PORT, ()=> {
  console.log(`Server is running on address http://localhost:${PORT}`);
});

