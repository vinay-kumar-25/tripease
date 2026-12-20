import express from "express";
const router = express.Router({ mergeParams: true });
import wrapAsync from "../utils/wrapAsync.js";
import { isLoggedIn, isOwner, validateListing } from "../middleware.js";
import listingControllers from "../Controllers/listing.js";
import multer from "multer";
import storage from "../cloudConfig.js";
const upload = multer({storage})


// listing main page
router.get("/", wrapAsync(listingControllers.index));

router
  .route("/new")
  .get(isLoggedIn, listingControllers.renderNewForm) // create new listing handle
  .post(isLoggedIn,upload.single('image'), wrapAsync(listingControllers.addNewListing)); // add the new listing info from form

router
  .route("/:id")
  .get(wrapAsync(listingControllers.showListing)) // show single listing
  .put(isLoggedIn, isOwner,upload.single('image'),wrapAsync(listingControllers.updateListing)) // update the listing in db
  .delete(isLoggedIn, isOwner, wrapAsync(listingControllers.destroyListing)); // deleting the listing

// Edit existing listing
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingControllers.renderEditForm)
);

export default router;
