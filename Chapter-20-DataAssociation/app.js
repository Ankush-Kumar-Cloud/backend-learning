const express =  require('express');
const { default: mongoose } = require('mongoose');

const app = express();

const useModel = require('./Models/userModel')
const postModel = require('./Models/postModel');
const userModel = require('./Models/userModel');



app.get('/', (req, res)=>{
  res.send("Hii Ankush")
})


app.get('/create', async(req, res)=>{
  const user = await useModel.create({
    userName: "Ankush",
    email: "ankushkumary77@gmail.com",
    age: 22
  })

  res.send(user)
})


app.get('/create/post', async (req, res) => {
  try {
    // ✅ await added
    const post = await postModel.create({
      postdata: "Kaho ka haal ba kareja",
      user: "6967db1cf7e22330347a9dc2"
    });

    // ✅ safer findById
    let user = await userModel.findById("6967db1cf7e22330347a9dc2");

    // ✅ null check
    if (!user) {
      return res.status(404).send("User not found");
    }

    // ✅ push post id
    user.posts.push(post._id);
    await user.save();

    res.send(post);
  } catch (error) {
    res.status(500).send(error.message);
  }
});








const DB_path = "mongodb+srv://ankushkumary393:ankushkumary393@cluster0.ctfl4af.mongodb.net/testingthedatabase?appName=Cluster0"




const PORT = 3000;
mongoose.connect(DB_path)
.then(()=>{
  console.log("Database Connected successfully")
  app.listen(PORT, ()=>{
  console.log(`Server is running on : http://localhost:${PORT}`)
})
})
.catch((err)=>{
  console.log("error 500 while connecting database"+err)
})



