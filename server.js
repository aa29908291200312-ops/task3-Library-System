require("dotenv").config();
const express=require("express");
const app=express();

// const Author = require("../models/Author");
// const Book = require("../models/Book");

const PORT=process.env.PORT ||3000 ;
app.use(express.json());

//connect route
const libraryRoutes = require("./routes/libraryRoutes");
app.use("/api", libraryRoutes);

//dbconnection
const mongoose=require("mongoose");


async function dbconnection() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to database");
  } catch (error) {
    console.log(error);
    console.log("Database connection failed");
  }
}

dbconnection();


//listen
app.listen(PORT, ()=>{
    console.log(`server is running ${PORT}`)
});
