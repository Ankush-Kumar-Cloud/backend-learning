const path = require('path');

const express = require("express");
const hostRouter = express.Router();

const rootDir = require('../utils/pathUtil');

hostRouter.get("/Contact-Us", (req, res) => {
  res.sendFile(path.join(rootDir, 'views', 'addHome.html'));
});

hostRouter.post("/Contact-Us",(req, res, next)=>{
  res.sendFile(path.join(rootDir, 'views','homeadded.html'))
});

module.exports = hostRouter;
