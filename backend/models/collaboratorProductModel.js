

import mongoose from "mongoose";

const collaboratorProductSchema=new mongoose.Schema({
  name:{type:String,required:true},
  secondaryName:{type:String,required:true},
  description:{type:String,required:true},
  price:{type:Number,required:true},
  oldPrice:{type:Number,required:false},
  discount:{type:Number,required:false},
  image:{type:Array,required:true},
  viewsizeimage:{type:Array,required:true},
  category:{type:String,required:false},
  subCategory:{type:String,required:false},
  organicNonorganic:{type:String,required:false},
  topwearCategory:{type:String,required:false},
  bottomwearCategory:{type:String,required:false},
  availableQuantity:{type:Number,required:true},
  accessories:{type:String,required:true},
  accessoriesCategory: {type:String,required:false},
  accessoriessubCategory: {type:String,required:false},
  sizes:{type:Array,required:true},
  bestseller:{type:Boolean},
  color:{type:String,required:false},
  date:{type:Number, required:true},
  status:{type:String,required:false, default:""},
})

const collaboratorProductModel = mongoose.models.collaboratorProduct ||  mongoose.model("collaboratorProduct",collaboratorProductSchema)

export default collaboratorProductModel


