// External Module
const express = require('express');

const path = require('path');

const userRouter = require('./Routers/userRouter');
const hostRouter = require('./Routers/hostRouter');

const app = express();

const rootDir = require('./utils/pathUtil');

app.use((req, res, next) => {
  console.log(req.url, req.method);
  next();
});
app.use(userRouter);
app.use(hostRouter);



app.get((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir,'views','404.html'));
});










const PORT = 3000;
app.listen(PORT, ()=> {
  console.log(`Server is running on address http://localhost:${PORT}`);
});

