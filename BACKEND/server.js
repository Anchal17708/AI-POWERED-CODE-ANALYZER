// require('dotenv').config()
// const app = require('./src/app')



// app.listen(3000, () =>{

// console.log('Server is running on http://localhost:3000')

// })

import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
