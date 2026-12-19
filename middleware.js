import Listing from "./models/Listings.js";
import { reviewValidator } from "./validatorJoi.js";
import Review from "./models/Reviews.js";
import { listingSchema } from "./validatorJoi.js";
import ExpressError from "./utils/ExpressError.js";

const isLoggedIn = (req,res,next)=>{
   if(!req.isAuthenticated()){
          req.session.redirectUrl = req.originalUrl;
          console.log(req.originalUrl);
          req.flash('error','You must be logined first')
          return res.redirect('/users/login')
        }
    next();
}

const saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl)
        res.locals.redirectUrl = req.session.redirectUrl;
    next()
}

//validator schema middleware
const validateListing = (req, res, next) => {
  const listing = { ...req.body };
  let { error } = listingSchema.validate(listing);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(" , ");
    throw new ExpressError(400, errMsg);
  } else next();
};

const isOwner = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing.owner.equals(req.user.id)) {
    req.flash("error", "You are not the owner of this listing");
    return res.redirect("/listings");
  } else next();
};

//validator schema middleware
const validateReview = (req, res, next) => {
  console.log(req.body.review)
  let { error } = reviewValidator.validate(req.body.review);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(" , ");
    throw new ExpressError(400, errMsg);
  } else next();
};

const isAuthor = async(req,res,next)=>{
  console.log("Middleware = isAuthor")
     let rev = await Review.findById(req.params.reviewId)
    if (!rev.author.equals(req.user.id)){
      req.flash("error","you are not the owner of this review")
      return res.redirect(`/listings/${req.params.id}`)
    }else next();
    
}
export {isLoggedIn,saveRedirectUrl,validateListing,isOwner,validateReview,isAuthor}