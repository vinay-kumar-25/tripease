import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Signup form
const renderSignUpForm = (req, res) => {
  res.render("signUp.ejs", {
    title: "TripEase",
  });
};

// Handle signup
const signUp = async (req, res, next) => {
  const { username, email, password } = req.body;

  const newUser = new User({
    username,
    email,
  });

  try {
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) next(err);
      req.flash("success", "Your registration is successful! Logged In");
      return res.redirect("/listings");
    });
  } catch (err) {
    if (err.name === "UserExistsError") {
      req.flash(
        "error",
        "This username is already registered. Please choose another."
      );
      return res.redirect("/users/signUp");
    }
    // Forward any other error to Express error middleware
    return next(err);
  }
};

const renderLoginForm = (req, res) => {
  // Login form
  res.render("login.ejs", {
    title: "TripEase",
  });
};

// Handle login
const login = async (req, res, next) => {
  req.flash("success", "Welcome again to Tripease Login Success");
  let redUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redUrl);
};

const loguout = (req, res, next) => {
  console.log("logout request come");

  req.logOut((err) => {
    if (err) {
      return next(err);
    }

    req.flash("success", "Logout Successful");

    return res.redirect("/listings");
  });
};

const userController = {
  renderSignUpForm,
  signUp,
  renderLoginForm,
  login,
  loguout,
};

export default userController;
