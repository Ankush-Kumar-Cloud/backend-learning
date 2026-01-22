// Authentication krne ke liye 

//sabse pahle hmian kuchh chijen sikhni hain alag alag

// cookie kaise set krte hain 
// How to use becrypt for Password encryption and decprytion 
// what is jwt and how to store data in jwt and how to take it out


const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const cookieParser = require('cookie-parser');
const app = express();

//read cookie
app.get("/", function(req, res){
  res.cookie("name", "ankush");
  res.send("done")
})



//Password Encryption 
app.get("/read", (req, res)=>{
  bcrypt.genSalt(10, function(err, salt){
    bcrypt.hash("Ankush", salt, function(err, hash){
      console.log(`This is hash : ${hash}`)
    })
    console.log(`This is solt : ${salt}`)
  })
})

app.use(cookieParser());


// Password Description
bcrypt.compare("Ankush@123", "$2b$10$acBDOXlw2WOfsorBSE7jre/GDxXGXwzB.v7LcNFTTCtnwp35qrK1m", function(err, result) {
    console.log(result);
});






app.get("/setCookie", function (req, res) {
  const token = jwt.sign({ email: "Ankush@123" }, "secret");

  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // localhost
    maxAge: 24 * 60 * 60 * 1000
  });

  console.log(token);
  res.send("Token cookie set");
});



app.get("/readCookie", function (req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).send("Token not found");
  }

  try {
    const data = jwt.verify(token, "secret");
    console.log(data);
    res.json(data);
  } catch (err) {
    res.status(401).send("Invalid token");
  }
});




PORT = 3000;;
app.listen(PORT, () =>{
  console.log(`the server is running on http://localhost:${PORT}`)


})



