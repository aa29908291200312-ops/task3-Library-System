const { ObjectId, Timestamp } = require("bson");

const mongoose=required("mongoose");

const bookSchema = new mongoose.schema(
    {
     title:{
        type:String,
        required:true,
     },
     auther:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"Auther"
     }
    },{Timestamp:true},
);


const Book = mongoose.model("Book", taskSchema);
module.exports = Book;