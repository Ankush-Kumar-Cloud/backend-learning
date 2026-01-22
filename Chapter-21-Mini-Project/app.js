const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const postModel = require("./models/postModel");
const userModel = require("./models/userModel");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const path = require('path');
 

const upload = require('./config/multerConfig');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());



app.get("/", (req, res) => {
  res.render("account");
});



//geting edit account
app.get('/edit-account/:id', isLoggedIn, async(req, res)=>{
  const {id} = req.params;
  const user = await userModel.findById(id)
  res.render('edit-account', {user})
})

//Updating account
app.post('/update-account/:id',isLoggedIn, async (req, res) => {
  try {
    const { id } = req.params;
    console.log(req.body)
    await userModel.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    res.redirect('/profile');
  } catch (error) {
    console.log(error);
    res.status(500).send("Something went wrong");
  }
});




app.get('/profile/upload', (req, res)=>{
  res.render('profileupload')
})

app.post('/upload',isLoggedIn, upload.single('images'), async(req, res)=>{

  console.log(req.file)
  const user = await userModel.findOne({email: req.user.email});

  user.profilepic = req.file.filename;

  await user.save();

  res.redirect('/profile')
})








app.get("/profile",isLoggedIn, async(req, res) => {
  const user = await userModel.findOne({email: req.user.email}).populate('posts') 
  res.render("profile", {user});
});

app.get("/like/:id", isLoggedIn, async (req, res) => {
  const { id } = req.params;

  const post = await postModel.findById(id);

  if (!post) {
    return res.status(404).send("Post not found");
  }

  if(post.likes.indexOf(req.user.userId) === -1){
    post.likes.push(req.user.userId);
  }else{
    post.likes.splice(post.likes.indexOf(req.user.userId),1)
  }
  await post.save();

  res.redirect("/profile");
});



// showing edit page
app.get("/edit/:id", isLoggedIn, async (req, res) => {
  const { id } = req.params;
  const post = await postModel.findById(id);
  res.render("edit", {post});
});


// updating content
app.post("/update/:id", isLoggedIn, async (req, res) => {
  const { _id } = req.params.id;
  const post = await postModel.findOneAndUpdate(_id, {content: req.body.content}, {new: true});
  res.redirect("/profile")
});


// Deleting posts
app.get("/delete/:id", async(req, res)=>{
  try{
    const { _id } = req.params.id;
    const deletedPost = await postModel.findOneAndDelete(_id)
    console.log(deletedPost)
    res.redirect('/profile')
  }catch(error){
    res.status(500).json({message: error.message})
  }
  
})



//Delete Account 
app.get('/delete-account/:id',isLoggedIn, async(req, res)=>{

  try{
    const {id} = req.params;

    //Here deleting collections of posts of that user
    await postModel.deleteMany({user: id})

    //Here deleting user account
    await userModel.findOneAndDelete(id)
    res.redirect('/')
  }catch(error){
    console.log(error)
    res.status(500).send("Somthing is wrong")
  } 
  
})





app.post("/post",isLoggedIn, async(req, res) => {
  const user = await userModel.findOne({email: req.user.email})
  const {content} = req.body;
  const post = await postModel.create({
    user: user._id,
    content: content
  })

  user.posts.push(post._id)
  await user.save();
  res.redirect('/profile')
});

app.post("/register", async(req, res) => {
  const { username, email, age, password } = req.body;
  const user = await userModel.findOne({ email: email });

  if (user) return res.status(500).send("user already registered");

  bcrypt.genSalt(10, async(err, salt) => {
    bcrypt.hash(password, salt, async(err, hash) => {
      const user = await userModel.create({
        username,
        email,
        age,
        password: hash
      })
      var token = jwt.sign({ email: email, userId: user._id }, 'shhhhh');
      res.cookie("token", token)
      res.send("registered")
    });    
  });
});



app.get('/login', async(req, res)=>{
  res.render('login')
})


app.post('/login', async(req, res)=>{
  const {email, password} = req.body;

  const user = await userModel.findOne({email: email});

  if(!user) return res.status(500).send("somthing went wrong");

    bcrypt.compare(password, user.password, function (err, result){

      if(result){
        var token = jwt.sign({ email: email, userId: user._id }, 'shhhhh');
        res.cookie("token", token)
        res.redirect('/profile')
      }
        else res.redirect("/")


  })

})

app.get('/logout', (req, res)=>{
  res.cookie("token", "")
  res.redirect('/login')
})






// function isLoggedIn(req, res, next){
//   try{
//     const token = req.cookies?.token; //optional chaining
//     if(!token){
//       res.redirect('/profile')
//     }
//     else{
//       const data = jwt.verify(token, 'shhhhh');
//       console.log("user is : "+res.user)
//       req.user = data;
//     }     
//     next();
//   }catch(error){
//     res.status(500).send({message: error.message})
//   }
// }


// protecting middleware
function isLoggedIn(req, res, next) {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.redirect("/login");
    }

    const data = jwt.verify(token, "shhhhh");
    req.user = data;

    next();
  } catch (error) {
    return res.redirect("/login");
  }
}




mongoose
  .connect("mongodb://127.0.0.1:27017/miniproject")
  .then(() => {
    console.log("Database connected successfully");
    app.listen(3000, () => {
      console.log(`Server is running on http://localhost:${3000}`);
    });
  })

  .catch((err) => {
    console.log(`the while connecting database ${err}`);
  });
