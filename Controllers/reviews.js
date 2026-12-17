import Listing from "../models/Listings.js";
import Review from "../models/Reviews.js";

// Create new Review
const createReview = async (req, res) => {
  console.log("Adding the new reveiws for propertyID : ", req.params.id);

  let list = await Listing.findById(req.params.id).populate("reviews");

  const newreview = await new Review(req.body.review);
  newreview.author = req.user.id;
  newreview.save();

  list.reviews.push(newreview);
  list.save();
  req.flash("success", "Review added successfully");
  res.redirect(`/listings/${req.params.id}`);
};

//Destroy Review
const destroyReview = async (req, res) => {
  console.log("Removing the review");

  let list = await Listing.findById(req.params.id);
  let rev = await Review.findById(req.params.reviewId);
  await list.reviews.pull(rev);
  await list.save();

  Review.findByIdAndDelete(req.params.reviewId);
  req.flash("success", "Review Deleted Successfully");
  res.redirect(`/listings/${req.params.id}`);
};

const reviewController = {
  createReview,
  destroyReview,
};

export default reviewController;
