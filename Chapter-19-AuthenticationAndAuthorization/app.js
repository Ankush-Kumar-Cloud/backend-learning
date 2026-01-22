const express = require("express");
const path = require("path");
const app = express();
const bcrypt = require("bcrypt");
const userModel = require("./model/userModel");
const jwt = require("jsonwebtoken")

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index");
});

//Create user

app.post("/create", async (req, res) => {
  let { userName, email, password, age } = req.body;
  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      try {
        const user = await userModel.create({
          userName: userName,
          email: email,
          password: hash,
          age: age
        });

        const token = jwt.sign({email}, "ankiiiii")
        res.cookie("token", token)


        res.status(201).json(user);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });
  });
});


// login accoutn

app.get('/login', (req, res)=>{
  res.render('login')
})


app.post('/login', async(req, res)=>{
  const user = await userModel.findOne({email: req.body.email});

  if(!user) return res.send('Somthing is wrong')
  console.log(user.password, req.body.password)  

  bcrypt.compare(req.body.password, user.password, function(req, result){
    console.log(result)

    if(!result) return res.send("somthing is wrong")
      else res.redirect('/')
    
  })

})

//logout account
app.get('/logout', (req, res)=>{
  res.cookie("token", "")
  res.redirect("/")
})




// Read Users

app.get("/readUsers", async (req, res) => {
  try {
    const users = await userModel.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

PORT = 3000;
app.listen(PORT, () => {
  console.log(`the server is running on http://localhost:${PORT}`);
});
