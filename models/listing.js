const mongoose = require("mongoose");
const Review = require("./review");
const User = require("./user");
const { Schema } = mongoose;
const listingSchema = new Schema({
    name: {
        type:String,
        required: [true, "Title is required"],
        trim: true
    },
    rate_500ml : 
    {
        type:Number,
        required:true,
        min: [0, "Price must be positive"]
    },
    rate_1kg : {
        type:Number,
        min: [0, "Price must be positive"],
        required:true
    },
        photo: {
            type:String,
        default:"https://images.unsplash.com/photo-xxx.jpg",
    //set default url for img
    set:(v)=>v==="" ? "https://images.unsplash.com/photo-xxx.jpg":v,
        required:true
    },

    description:{
        type:String,
        required: [true, "Description cannot be empty"],
        maxlength: 500
    },
    reviews:[
    {
         type:Schema.Types.ObjectId,
         ref:Review
    }
    ],
    owner: {
    type: Schema.Types.ObjectId,
    ref:User
}
});

listingSchema.post("findOneAndDelete", async (listing) => {
if (listing)
{await Review.deleteMany ({_id: {$in: listing.reviews } });
}
});
//creating model 
 const Listing = mongoose.model("Listing",listingSchema);
 module.exports = Listing;