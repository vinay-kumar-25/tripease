//making the module
import mongoose from "mongoose";
import { Schema } from "mongoose";
import Review from "./Reviews.js";
import User from "./User.js";
const ListSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  desp: {
    type: String,
  },
  image: {
    url: { type: String },
    filename: { type: String },
  },
  price: Number,
  Location: String,
  Country: String,
  reviews: [{ type: Schema.Types.ObjectId, ref: "Review" }],
  owner: { type: Schema.Types.ObjectId, ref: "User" },
  geometry: {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
    },
    filters: {
      type: [String],
      enum: [
        "trending",
        "rooms",
        "mountains",
        "beaches",
        "cabins",
        "amazing",
        "pools",
        "camping",
        "farms",
        "arctic",
        "boats",
      ],
    },
  },
});

ListSchema.post("findOneAndDelete", (doc) => {
  Review.deleteMany({ _id: { $in: doc.reviews } }).then((res) => {
    console.log("Sare review delete kr diye");
  });
});

const Listing = mongoose.model("Listing", ListSchema);

export default Listing;
