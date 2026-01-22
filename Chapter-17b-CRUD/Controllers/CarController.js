const CarProduct = require('../model/Products');

const getAddCars =  async(req, res)=>{
  try{
    const carproduct = await CarProduct.create(req.body);
    res.status(200).json(carproduct);

  }catch(error){
    res.status(500).json({message: error.message})
  }
}

const getAllCars = async(req, res) =>{
  try{
    const carproduct = await CarProduct.find({});
    res.status(200).json(carproduct);
  }catch(error){
    res.status(500).json({message: error.json})
  }   
}


const getSingleCar = async(req, res)=>{
  try{
    const {id} = req.params;
    const carproduct = await CarProduct.findById(id);
    res.status(200).json(carproduct);
  }catch(error){
    res.status(500).json({message: error.message})
  }
}


const getUpdateCar = async(req, res) =>{

  try{
    const {id} = req.params;
    const carproduct = await CarProduct.findByIdAndUpdate(id, req.body);
    if(!carproduct){
      res.status(404).json({message: "car is not found"})
  }
    const updatedcar = await CarProduct.findById(id);
    res.status(200).json(updatedcar);


  }catch(error){
    res.status(500).json({message: error.message})
  }
  
}


const getDeleteCar =  async(req, res) =>{
  try{
    const {id} = req.params;
    const carproduct = await CarProduct.findByIdAndDelete(id, req.body);
    if(!carproduct){
      res.status(404).json({message: "Product is not foud"});
  }
    res.status(200).json({message: "car is deleted successfully"});

  }catch(error){
    res.status(500).json({message: error.message});
  }

}

module.exports = {
  getAddCars,
  getAllCars,
  getSingleCar,
  getUpdateCar,
  getDeleteCar

}