// Core Modules


// External Module
const express = require('express');
const storeRouter = express.Router();

const storeController = require("../controllers/storeController");

// Local Module


storeRouter.get("/", storeController.getIndex);
storeRouter.get("/homes", storeController.getHomes);
storeRouter.get("/booking", storeController.getBooking);
storeRouter.get("/favourites", storeController.getFavouriteList);
storeRouter.get("/homes/:homeId", storeController.getHomeDetails);
storeRouter.post("/favourites", storeController.postAddToFavourite)
storeRouter.post("/delete-favourites/:homeId", storeController.removeFromFavourites);


module.exports = storeRouter;