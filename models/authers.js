const mongoose=require("mongoose");

const autherSchema =new mongoose.Schema(
    {
        name:{
            type: String,
            required: true
        },
    },{Timestamp:true},
);

const Auther = mongoose.model("Auther", autherSchema);
module.exports = Auther;