
const express = require('express');


const { getAddCars, getAllCars, getSingleCar, getUpdateCar, getDeleteCar } = require('../Controllers/CarController');

const routes = express.Router();

routes.post('/cars', getAddCars);


//fetching all cars

routes.get('/cars', getAllCars);


//updating all cars

routes.get('/cars/:id', getSingleCar);

routes.put('/cars/:id', getUpdateCar);

routes.delete('/cars/:id', getDeleteCar);


module.exports =  routes;