import express from "express";
import wrapAsync from "../utils/wrapAsync.js";
import passport from "passport";
import { saveRedirectUrl } from "../middleware.js";
import userController from "../Controllers/user.js";
import User from "../models/User.js";

const router = express.Router();


router.route("/signUp")
.get(userController.renderSignUpForm)//render signup form
.post(wrapAsync(userController.signUp))//handle signup

// router.route("/login")
// .get(userController.renderLoginForm)
// .post(saveRedirectUrl,
//   //ye passport session ko reset kr deta hai to isse pehle locals me save krna hoga isko
//   passport.authenticate("local", {
//     failureRedirect: "/users/login",
//     failureFlash: true,
//   }),
//   wrapAsync(userController.login)
// );

// bypasssing login for one time
router.get("/login", async (req, res, next) => {
  try {
    const testUser = await User.findOne({
      username: "vinay"
    });

    if (!testUser) {
      return res.status(404).send("Test user not found");
    }

    req.login(testUser, (err) => {
      if (err) return next(err);

      const redirectUrl = res.locals.redirectUrl || "/listings";
      res.redirect(redirectUrl);
    });
  } catch (err) {
    next(err);
  }
});

router.get("/logout", userController.loguout);

export default router;
