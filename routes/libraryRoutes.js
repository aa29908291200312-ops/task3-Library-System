const express = require("express");

const router = express.Router();

const Author = require("../models/authers");
//post

router.post("/authors", async(req , res)=>{

try{
    const auther=await Author.create(req.body);
    res.status(201).json({
        sucess: true,
        data: auther,
    });
}catch(error){
    res.status(500).json({
        sucess: false,
        msg:"server error"
    });
}



});


router.post=("/books", async(req,res)=>{
    try{
        const book=await Book.create(req.body);
        res.status(201).json({
            succes: true,
            data:book,
        });
    }catch(error){
        res.status(500).json({
            succes: false,
            msg:"server error"
        });
    }
});


//get


router.get("/books", async (req, res) => {
  try {
    const books = await Book.find().populate("author");

    res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

module.exports = router;