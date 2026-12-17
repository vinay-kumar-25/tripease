import express from "express"
const router  = express.Router({mergeParams:true});
import wrapAsync from "../utils/wrapAsync.js";
import { isLoggedIn,isAuthor,validateReview } from "../middleware.js"

import reviewController from "../Controllers/reviews.js";

// create review 
router.post("",isLoggedIn,validateReview,
  wrapAsync(reviewController.createReview)
);

//delete review
router.delete("/:reviewId",isLoggedIn,isAuthor,
  wrapAsync(reviewController.destroyReview)
);

export default router;