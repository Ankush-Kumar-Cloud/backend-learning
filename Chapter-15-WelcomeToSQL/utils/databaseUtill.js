const mySql = require("mysql2");



const pool = mySql.createPool({
  host: "localhost",
  user: "root",
  password: "Ankush@393",
  database: "airbnb",
})

module.exports = pool.promise();