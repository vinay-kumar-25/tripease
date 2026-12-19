import Listing from "../models/Listings.js";

const index = async (req, res, next) => {
  let all = await Listing.find();
  res.render("main.ejs", { all, title: "TripEase" });
};

const renderNewForm = (req, res) => {
  console.log("add req success");
  return res.render("newlisting.ejs", {
    title: "New Listing Add",
  });
};

const showListing = (req, res) => {
  return Listing.findById(req.params.id)
    .populate({ path: "reviews", populate: { path: "author" } }) //nested populate
    .populate("owner")
    .then((result) => {
      console.log(result);

      res.render("show", {
        result,
        title: result.title,
      });
    });
};

const renderEditForm = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  res.render("edit.ejs", {
    listing,
    title: "Edit",
  });
};

const addNewListing = async (req, res, next) => {
  console.log("request to create new listing");
  const listing = { ...req.body, owner: req.user.id };
  listing.image = {url:req.file.path,filename:req.file.filename};
  
  console.log("image = ",req.file);
  console.log("url of uploaded file = ",req.file.path);
  console.log("filename of uploaded file = ",req.file.filename);
  
  await Listing.insertOne(listing);
  req.flash("success", "Listing added Successfully");
  res.redirect("/listings");
};

const updateListing = async (req, res) => {
  const id = req.params.id;
  console.log("updating the listing for id ", id);
  console.log(req.body);
  
  const result = await Listing.findByIdAndUpdate(
    id,
    { ...req.body },
    { runValidators: true, new: true }  
  );

  if(req.file){
    result.image = {
      url:req.file.path,
      filename:req.file.filename
    }
    await result.save();
  }

  console.log(result);
  req.flash("success", "Listing is updated successfully");

  res.redirect("/listings");
};

const destroyListing = (req, res) => {
  console.log(req.params.id);
  return Listing.findByIdAndDelete(req.params.id)
    .then((result) => {
      console.log(result);
      req.flash("success", "Listing Deleted Successfully");
      res.redirect("/listings");
    })
    .catch((err) => {
      console.log(err);
      req.flash("error", "Something went wrong");
      res.redirect(`/listings/:${id}`);
    });
};

const listingController = {
  index,
  renderNewForm,
  showListing,
  renderEditForm,
  addNewListing,
  updateListing,
  destroyListing,
};

export default listingController;
