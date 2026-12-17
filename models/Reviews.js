//making the module 
import mongoose, { Schema } from "mongoose";
import User from "../models/User.js";

const ReviewSchema = new mongoose.Schema({
    comment:{
        type:String,
        required:true,
    },
    
    rating:{
        type:Number,
        min:1,
        max:5
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
    author:{
        type:Schema.Types.ObjectId,
        ref:"User"
    }
})

const Review = mongoose.model("Review",ReviewSchema);

export default Review;