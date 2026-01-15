const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing"); 
const methodOverride = require("method-override");
const ExpressError = require("../utils/ExpressError");
router.use(methodOverride("_method"));
// const Review = require("../models/review"); 
const {listingSchema,reviewSchema} = require("../schema");
const {isLoggedIn} = require("../middleware.js");
//controller - 
const listingController = require("../Controllers/listings.js");
const reviewController = require("../Controllers/reviews.js");
// --------------------- VALIDATION MIDDLEWARE ---------------------
const validateListing = (req, res, next)=>
{
let { error } = listingSchema.validate(req.body);
if (error) {
throw new ExpressError(400, error);
}
else {
next();
}};
//validate review
const validateReview = (req, res, next)=>
{
let { error } = reviewSchema.validate(req.body);
if (error) {
throw new ExpressError(400, error);
}
else {
next();
}};
// ----------------------- ROUTES ----------------------------


// INDEX ROUTE — Show all listings && // CREATE ROUTE — Add new listing
router
.route("/")
.get( wrapAsync(listingController.index))
.post( isLoggedIn, validateListing, wrapAsync(listingController.createListing));

// NEW ROUTE — Show form
router.get("/new", isLoggedIn, listingController.renderNewform);

router.route("/:id")
.put( isLoggedIn, validateListing, wrapAsync(listingController.updateListing))// UPDATE ROUTE — Apply changes
.delete( isLoggedIn, wrapAsync(listingController.destroyListing))// DELETE ROUTE
.get( wrapAsync(listingController.showListing));// SHOW ROUTE — View 1 listing

// EDIT ROUTE — Show edit form
router.get("/:id/edit", isLoggedIn, wrapAsync(listingController.renderEditForm));
// Reviews route 

router.post("/:id/reviews", validateReview, wrapAsync(reviewController.createReview));
router.delete("/:id/reviews/:reviewId", wrapAsync(reviewController.deleteReview));
module.exports = router; 
