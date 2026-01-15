const Listing = require("../models/listing"); 
const Review = require("../models/review"); 
const wrapAsync = require("../utils/wrapAsync");

module.exports.createReview = wrapAsync(async (req, res) => {
  const { id } = req.params;
  
  // 1️⃣ Find the listing by ID
  const listing = await Listing.findById(id);
  if (!listing) {
    throw new Error("Listing not found!");
  }

  // 2️⃣ Create new review using form data
  const newReview = new Review(req.body.review);

  // 3️⃣ Push review into listing's reviews array
  listing.reviews.push(newReview);

  // 4️⃣ Save both documents
  await newReview.save();
  await listing.save();
 req.flash("success","New Review created");
  // 5️⃣ Redirect back to the listing’s page
  res.redirect(`/listings/${listing._id}`);
});

module.exports.deleteReview = wrapAsync(async(req,res)=>{
let {id,reviewId} = req.params;
await Listing.findByIdAndUpdate(id,{$pull: {reviews: reviewId}});
await Review.findByIdAndDelete(reviewId);
res.redirect(`/listings/${id}`);
})