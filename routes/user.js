import express from "express";
import wrapAsync from "../utils/wrapAsync.js";
import passport from "passport";
import { saveRedirectUrl } from "../middleware.js";
import userController from "../Controllers/user.js";

const router = express.Router();


router.route("/signUp")
.get(userController.renderSignUpForm)//render signup form
.post(wrapAsync(userController.signUp))//handle signup

router.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl,
  //ye passport session ko reset kr deta hai to isse pehle locals me save krna hoga isko
  passport.authenticate("local", {
    failureRedirect: "/users/login",
    failureFlash: true,
  }),
  wrapAsync(userController.login)
);

router.get("/logout", userController.loguout);

export default router;
