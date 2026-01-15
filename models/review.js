const mongoose = require("mongoose");
const { Schema } = mongoose;
const User = require("./user");
const reviewSchema = new Schema({
    comment:String,
    rating:{
        type:Number,
        min:1,
        max:5,
    },
    createrAt:{
        type:Date,
        default:Date.now()
    }
    ,
    author: {          
    type: Schema.Types.ObjectId,
    ref: User,
    required: true
  }
});
const Review = mongoose.model("Review",reviewSchema);
module.exports = Review;