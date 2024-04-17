const {createPool} = require("mysql2")
const pool= createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "training_institute"});
module.exports = pool;