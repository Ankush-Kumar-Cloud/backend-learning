const express = require('express');
const mongoose = require('mongoose');


const Product = require('./models/product.model');

const app = express();

app.use(express.json());

app.use(express.urlencoded({extended: false}));

app.get('/', (req, res) =>{
  res.send("I'm learning about the authentication in the backend")
})



app.post('/api/products', async (req, res) =>{
  try{
    const {name} = req.body;

    const existingProduct = await Product.findOne({name});

    if(!existingProduct){
      const product = await Product.create(req.body);
      console.log(req.body);
      res.status(200).json(product);
    }else{
      res.status(400).json({messge: "Product is already exist"})
    }
    
  }catch (error) {
    res.status(500).json({message: error.message})
    
  }
})

//fetching all products
app.get('/api/products', async(req, res) =>{
  try{
    const Products = await Product.find({})
    res.status(200).json(Products);

  }catch(error){
    res.status(500).json({message: error.message})
  }
})

// fetching an indivisual product
app.get('/api/product/:id', async(req, res) =>{
  try{
   const {id} = req.params;
   const product =  await Product.findById(id);
   res.status(200).json(product);

  }catch(error){
    res.status(500).json({Meassge: error.message})
  }
})


//Updating the Product
app.put('/api/product/:id', async(req, res) =>{
  try{
    const {id} = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);
    console.log('on findById '+product);

    if(!product){
      res.status(404).json({Meassge: error.message})
    }
    const updatedProduct = await Product.findById(id);
    console.log(` the is the updated produvt that id ${updatedProduct}`);

    res.status(200).json(updatedProduct);

  }catch{
    res.status(500).json({Meassge: error.message})
  }
})



//Deleting the product

app.delete('/api/product/:id', async(req, res) =>{
  try{
    const {id} = req.params;
    const product = await Product.findByIdAndDelete(id);

    if(!product){
      res.status(404).json({message: "Product not found"})
    }
    res.status(200).json({messge: `Product is deleted successfully${product}`});


  }catch(error){
    res.status(500).json({message: error.message})
  }

})


const PORT = 3000;


mongoose.connect("mongodb+srv://ankushkumary393:ankushkumary393@cluster0.ctfl4af.mongodb.net/Node-API?appName=Cluster0")

.then(()=>{
  app.listen(PORT, ()=>{
  console.log(`the server is running on http://localhost:${PORT}`)
})
  console.log("Mongo Connected Successfully")
})

.catch((error)=>{
  console.log("error while connecting mongoDB"+ error)
})