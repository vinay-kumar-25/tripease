// initialisation things
import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import methodOverride from "method-override";
import ejsMate from "ejs-mate";
import ExpressError from "./utils/ExpressError.js";
import { configDotenv } from "dotenv";
configDotenv();
import MongoStore from "connect-mongo";



import session from "express-session";
import flash from "connect-flash";

import passport from "passport";
import LocalStrategy from "passport-local";

import User from "./models/User.js";
import listings from "./routes/listing.js";
import reviews from "./routes/review.js";
import users from "./routes/user.js";

const app = express();
const port = 5050;

const store = MongoStore.create({
  mongoUrl:process.env.MONGO_URL,
  crypto:{
    secret:process.env.MONGO_SESSION_SECRET
  },
  touchAfter: 24 * 3600 // in seconds 
})

const sessionOptions = {
  store:store,
  secret: "keyboard cat",
  resave: false,
  saveUninitialized: false,
  cookie: {
    expires: Date.now() + 1000 * 60 * 60 * 24 * 3,
    maxAge: 1000 * 60 * 60 * 24 * 3,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));
app.use(flash());

store.on("connected", () => {
    console.log("MongoDB session store connected");
});

store.on("error", (err) => {
    console.log("Session store error:", err);
});

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Fix for ES modules (since __dirname is not available)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Tell Express where the "views" folder is
app.engine("ejs", ejsMate);
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Public folder setup
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static("public"));

// to understand the urlencoded data
app.use(express.urlencoded({ extended: true }));

//method override
app.use(methodOverride("_method"));

//  mongoose connect
async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}

main()
  .then(() => {
    console.log("connected to DATABASE successfully");
  })
  .catch((err) => {
    console.log(err);
  });

// port listening
app.listen(port, () => {
  console.log("listeng on the port ", port);
});

app.use((req, res, next) => {
  console.log("----------------------------")
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  console.log("originalUrl = " ,req.originalUrl)
  res.locals.currUser = req.user;
  
  next();
});

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.use("/listings", listings);

app.use("/listing/:id/review", reviews);

app.use("/users", users);

app.get("/.well-known/appspecific/com.chrome.devtools.json", (req, res) => {
  res.status(404).end();
});
// "*" ke jagah pe "/{*splat}" use kro bhai
app.all("/{*splat}", (req, res, next) => {
  console.log("SPLAT HIT:");
  console.log("METHOD:", req.method);
  console.log("URL:", req.originalUrl);
  console.log(
    "I am the Splat wala logic , pr tum yha kyu aarhe ho  , page nhi mila kya tumhe"
  );
  console.log(req.list);

  next(new ExpressError(404, "page not found !"));
});

app.use((err, req, res, next) => {
   
  let { statusCode = 500, message = "Something went wrong" } = err;
  console.log(err);

  res.status(statusCode).render("error.ejs", { message, title: "Error" });
});
