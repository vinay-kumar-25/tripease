import express from "express"
const router  = express.Router({mergeParams:true});
import wrapAsync from "../utils/wrapAsync.js";
import Listing from "../models/Listings.js";
import {listingSchema,reviewValidator} from "../validatorJoi.js";
import ExpressError from "../utils/ExpressError.js";



//validator schema middleware
const validateListing = (req, res, next) => {
  const listing = { ...req.body };
  let { error } = listingSchema.validate(listing);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(" , ");
    throw new ExpressError(400, errMsg);
  } else next();
};

// listing main page
router.get("/",
  wrapAsync(async (req, res, next) => {
    let all = await Listing.find();
    res.render("main.ejs", { all, title: "TripEase" });
  })
);

// create new listing handle
router.get("/new",
    (req, res) => {
        console.log("add req success");
        return res.render("newlisting.ejs", {
            title: "Add"
        });
    }
);

// show single listing
router.get("/:id",
  wrapAsync((req, res) => {
    return Listing.findById(req.params.id).populate("reviews").then((result) => {
      console.log(result);
      res.render("show", {
        result,
        title: result.title,
      });
    });
  })
);

// edit the existing request handle
router.get("/:id/edit",
  wrapAsync((req, res) => {
    console.log(req.params.id);
    return Listing.findById(req.params.id)
      .then((result) => {
        console.log(result);
        res.render("edit.ejs", { result, title: "Edit" });
      })
      .catch((err) => {
        console.log(err);
        res.send("Edit me error ");
      });
  })
);

// add the new listing info from form
router.post("/new",
  validateListing,
  wrapAsync(async (req, res, next) => {
    console.log("post request aayi hai");
    const listing = { ...req.body };
    console.log(listing);
    await Listing.insertOne(listing);

    res.redirect("/listings");
  })
);

// update the listing in db
router.put("/:id",
  wrapAsync(async (req, res) => {
    const id = req.params.id;
    console.log("updating the listing for id ",id);
    
    const result = await Listing.findByIdAndUpdate(
      id,
      { ...req.body },
      { runValidators: true, new: true }
    );

    console.log(result);

    res.redirect("/listings");
  })
);
// deleting the listing
router.delete("/:id",
  wrapAsync((req, res) => {
    console.log(req.params.id);
    return Listing.findByIdAndDelete(req.params.id)
      .then((result) => {
        console.log(result);
        res.redirect("/listings");
      })
      .catch((err) => {
        console.log(err);
        res.send("Edit me error ");
      });
  })
);


export default router;