const express = require('express');
const app = express();

const path = require('path');

const userModel = require('./model/user');




app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'Public')))

app.get('/', (req , res)=>{
  res.render('index')
})

app.get('/read', async(req, res) =>{

  const users = await userModel.find();
    res.render('read', {users})

})


app.get('/delete/:id', async(req, res)=>{

  try{
    const {id} = req.params;
    const user = await userModel.findByIdAndDelete(id);

    if(!user){
      res.status(404).json({message: "this image is not found"})
    }
  }catch(error){
    res.status(500).json({message: error.message})
  }
  

  res.redirect('/read')
})


app.get('/edit/:id', async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) {
      return res.status(404).send("User not found");
    }

    res.render('edit', { user });

  } catch (error) {
    res.status(500).send(error.message);
  }
});


app.post('/update/:homeId', async(req, res) =>{
  try{
    const {homeId} = req.params;
    const user = await userModel.findByIdAndUpdate(homeId, req.body , {new: true});

    if(!user){
      res.status(404).json({message: "User not found"})
    }
    
    res.redirect('/read')

  }catch(error){
    res.status(500).json({message: error.message})
  }

  
})



app.post('/creat-post', async(req, res) =>{
  
  let createdUser = await userModel.create({
    name: req.body.name,
    email: req.body.email,
    image: req.body.image
  });

  res.redirect('/read');
})

const PORT = 3000;

app.listen(PORT, () =>{
  console.log(`Server running on address http://localhost:${PORT}`)
})