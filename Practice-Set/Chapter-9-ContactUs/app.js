// External Module
const express = require('express');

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

app.use("/Contact-Us", (req,res, next)=>{
  console.log("5th Middleware", req.path, req.method);
  res.send(`<h1>5th Middleware is running ${req.path}</h1>
    <form action="/Contact-Us" method="POST">
      <input type="text" name="name" placeholder="Enter your name" />
      <input type="text" name="email" placeholder="Enter your Email" />
      <button type="submit">Submit</button>
    </form>`);
})


app.use("/Contact-Us",(req, res, next)=>{
  console.log("6th Dummy Middleware",  req.path, req.method);
  res.send(`<h1>finally we are contecting you</h1>`)
})

app.use("/", (req,res, next)=>{
  console.log("4th Middleware", req.path, req.method);
  res.send(`<h1>4th Middleware is running ${req.path}</h1>`)
})





const PORT = 3000;
app.listen(PORT, ()=> {
  console.log(`Server is running on address http://localhost:${PORT}`);
});

