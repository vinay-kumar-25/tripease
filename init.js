
import mongoose from "mongoose";
import Listing from "./models/Listings.js";

const listings = [
  {
    title: "Royal Haveli",
    desp: "Traditional haveli with Rajasthani architecture and antique interiors.",
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/1996_-218-20A_Jodhpur_Hotel_Umaid_Bhawan_Palace_%282233393509%29.jpg/500px-1996_-218-20A_Jodhpur_Hotel_Umaid_Bhawan_Palace_%282233393509%29.jpg",
      filename: "seed/royal-haveli"
    },
    price: 400000,
    Location: "Jaipur, Rajasthan",
    Country: "India"
  },
  {
    title: "Modern Hill Cabin",
    desp: "Glass-walled cabin offering sunrise views over lush valleys.",
    image: {
      url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      filename: "seed/modern-hill-cabin"
    },
    price: 220000,
    Location: "Mussoorie, Uttarakhand",
    Country: "India"
  },
  {
    title: "Desert Oasis Villa",
    desp: "Luxury desert villa with infinity pool and starry night views.",
    image: {
      url: "https://imgs.search.brave.com/zjv10utUFqIAz_U1baMMLDaT5cSiStJBhutfTSfBK1g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTU1/NTk3NTc1L3Bob3Rv/L21hbnNpb24tZGVz/ZXJ0LXNvdXRo d2Vz dC12aWxsYS1hcmNo/aXRlY3R1cmUuanBn",
      filename: "seed/desert-oasis-villa"
    },
    price: 350000,
    Location: "Jaisalmer, Rajasthan",
    Country: "India"
  },
  {
    title: "Himalayan Retreat",
    desp: "A cozy wooden cottage with panoramic mountain views and a fireplace.",
    image: {
      url: "https://imgs.search.brave.com/TCDT9d7G9taOnWC5XfFKeJ1ndL2ugHIMA0LlIilD9nw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9oaW1h/bGF5YW4tdHJhZGl0/aW9uYWwtaG91c2Ut/dHJhZGl0aW9uYWwt/aGltYWxheWFuLXdv/b2Rlbi1ob3VzZS1z/YW5rcmktcmFuZ2Ut/dXR0cmFraGFuZC1p/bmRpYS0xMjk0NzAy/OTAuanBn",
      filename: "seed/himalayan-retreat"
    },
    price: 250000,
    Location: "Manali, Himachal Pradesh",
    Country: "India"
  },
  {
    title: "Lakeview Villa",
    desp: "Spacious villa overlooking the serene Naini Lake, ideal for family vacations.",
    image: {
      url: "https://imgs.search.brave.com/JYBte7EjYr_-W93tSzkHtqLCbisIRrQFsMW7cocLadc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/NjA1YTE2M2FkMWUx/Y2JjYmU0MzQxNmMv/NjYxODJlZWFiZDYzMDhhN2VjMzZiM2M0X0xha2UtVmlldy1W/aWxsYXMlMjAoMTcpLmpwZw",
      filename: "seed/lakeview-villa"
    },
    price: 320000,
    Location: "Nainital, Uttarakhand",
    Country: "India"
  },
  {
    title: "Urban Luxe Apartment",
    desp: "Modern apartment with smart home features and skyline views.",
    image: {
      url: "https://images.unsplash.com/photo-1502005097973-6a7082348e28",
      filename: "seed/urban-luxe-apartment"
    },
    price: 150000,
    Location: "Bengaluru, Karnataka",
    Country: "India"
  },
  {
    title: "Goan Beach House",
    desp: "Tropical beach house just 200m from the sea, with palm gardens.",
    image: {
      url: "https://imgs.search.brave.com/XtAQBQk0hmG1pcfBIt20iYSOHDR7VsZyXFyW3Do-X8Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5lYXNlbXl0cmlw/LmNvbS9tZWRpYS9I/b3RlbC9TSEwtMjQw/MzIzMTk2NjYxNjU2/My9Db21tb24vQ29t/bW9uWHZJdE1HLmpwZw",
      filename: "seed/goan-beach-house"
    },
    price: 180000,
    Location: "Goa",
    Country: "India"
  },
  {
    title: "Houseboat Paradise",
    desp: "Traditional Kerala houseboat with elegant interiors, floating on backwaters.",
    image: {
      url: "https://www.houseboating.org/cdn-cgi/image/format=auto,quality=75/https://assets.houseboating.org/new/State-Dock-1000-Paradise-Media-111-550x413.jpeg",
      filename: "seed/houseboat-paradise"
    },
    price: 200000,
    Location: "Alleppey, Kerala",
    Country: "India"
  },
  {
    title: "Tea Garden Cottage",
    desp: "Charming cottage in the middle of tea estates, with colonial vibes.",
    image: {
      url: "https://imgs.search.brave.com/mmqxxbfykW-f8kNy3nTAeykspdVBQyAiwMI2yrqkN6w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzc2L2Qz/LzE3Lzc2ZDMxNzhl/OWZmMzdhMjk5NmFi/Mjk4MzBmNDVkZDQ2LmpwZw",
      filename: "seed/tea-garden-cottage"
    },
    price: 210000,
    Location: "Darjeeling, West Bengal",
    Country: "India"
  },
  {
    title: "Skyline Penthouse",
    desp: "Penthouse suite with rooftop lounge, private bar, and city views.",
    image: {
      url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      filename: "seed/skyline-penthouse"
    },
    price: 500000,
    Location: "Mumbai, Maharashtra",
    Country: "India"
  },
  {
    title: "Forest Hideaway",
    desp: "Eco-friendly home in dense forests, with natural wood interiors.",
    image: {
      url: "https://www.aspinalfoundation.org/media/3723/img_5932_sue-edit_small.jpg",
      filename: "seed/forest-hideaway"
    },
    price: 170000,
    Location: "Coorg, Karnataka",
    Country: "India"
  },
  {
    title: "Riverside Bamboo House",
    desp: "Handcrafted bamboo home by the riverside, perfect for nature lovers.",
    image: {
      url: "https://imgs.search.brave.com/jWFnzXWgJtLCRHRJhJVKfe72IGzCGPvPNivjLEC6X9A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9iYW1i/b28taG91c2UtMTU3/OTU0NzUuanBn",
      filename: "seed/riverside-bamboo-house"
    },
    price: 140000,
    Location: "Rishikesh, Uttarakhand",
    Country: "India"
  }
];

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/TripEase");

  console.log("Connected to DATABASE successfully");

  const updatedListings = listings.map((obj) => ({
    ...obj,
    owner: "6addb5b33423d1cb92069f24"
  }));

  await Listing.insertMany(updatedListings);

  console.log("All listings inserted successfully");
}

main()
  .then(() => mongoose.connection.close())
  .catch((err) => {
    console.log(err);
    mongoose.connection.close();
  });
