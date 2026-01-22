// Core Modules


// External Module
const express = require('express');
const storeRouter = express.Router();

const storeController = require("../controllers/storeController");

// Local Module


storeRouter.get("/", storeController.getIndex);
storeRouter.get("/home-list", storeController.getHomes);
storeRouter.get("/booking", storeController.getBooking);
storeRouter.get("/favourite-list", storeController.getFavourite);

storeRouter.get("/homes/:homeId", storeController.getHomeDetails);


module.exports = storeRouter;