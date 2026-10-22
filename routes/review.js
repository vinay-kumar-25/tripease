import express from "express"
const router  = express.Router({mergeParams:true});
import wrapAsync from "../utils/wrapAsync.js";
import Listing from "../models/Listings.js";
import {listingSchema,reviewValidator} from "../validatorJoi.js";
import ExpressError from "../utils/ExpressError.js";
import Review from "../models/Reviews.js";




//validator schema middleware
const validateReview = (req, res, next) => {
  console.log(req.body.review)
  let { error } = reviewValidator.validate(req.body.review);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(" , ");
    throw new ExpressError(400, errMsg);
  } else next();
};

//Reviews
router.post("",validateReview,
  wrapAsync(async (req, res) => {
    console.log("Adding the new reveiws for propertyID : ", req.params.id);

    let list = await Listing.findById(req.params.id).populate("reviews");

    const newreview = await new Review(req.body.review);
    newreview.save();

    list.reviews.push(newreview);
    list.save()
    res.redirect(`/listings/${req.params.id}`)  
  })
);
//Reviews
router.delete("/:reviewId",
  wrapAsync(async (req, res) => {
    console.log("Removing the review")

    let list = await Listing.findById(req.params.id)
    let rev = await Review.findById(req.params.reviewId)
    await list.reviews.pull(rev);
    await list.save()

    Review.findByIdAndDelete(req.params.reviewId);
    res.redirect(`/listings/${req.params.id}`)  
  })
);

export default router;