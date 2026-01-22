const http = require('http');
const testingSyntax = require('./syntax');
const testingruntime = require('./runtimeError');
const testinglogical = require('./LogicalError')

const server = http.createServer((req, res) =>{
  console.log(req.url, req.method);
  // testingSyntax();
  // testingruntime();
  testinglogical();
})

const PORT = 3002;

server.listen(PORT, () =>{
  console.log(`Server runnig on address http://localhost:${PORT}`);
});

