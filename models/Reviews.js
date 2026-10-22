//making the module 
import mongoose from "mongoose";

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
    }
})

const Review = mongoose.model("Review",ReviewSchema);

export default Review;