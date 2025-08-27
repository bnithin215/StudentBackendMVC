
const mongoose=require('mongoose')
const { type } = require('os')

 const Studentschema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        required:true,

    },
    email:{
        type:String,
        required:true,

    }
 });

 const Student=mongoose.model('Student',Studentschema)
 module.exports=Student;

