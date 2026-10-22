import express from "express"
const router  = express.Router({mergeParams:true});
import wrapAsync from "../utils/wrapAsync.js";
import Listing from "../models/Listings.js";
import {listingSchema,reviewValidator} from "../validatorJoi.js";
import ExpressError from "../utils/ExpressError.js";
import User from "../models/User.js";


router.post("/signUp",wrapAsync(async(req,res)=>{
  console.log("SignUp request");
  const {username , email, password} = req.body;
  const newUser = new User({
    email:email,
    username:username,
    password:password
  })

  let result = await User.register(newUser,"helloworld")
  req.flash("success","your Registration is successful")
  res.redirect("/listings");
}))

router.get("/signUp",(req,res)=>{
  console.log("signUp form request");
  res.render("signUp.ejs",{title:"TripEase"})
  
})

export default router;