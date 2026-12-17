
let listings = [
  {
    title: 'Royal Haveli',
    desp: 'Traditional haveli with Rajasthani architecture and antique interiors.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/1996_-218-20A_Jodhpur_Hotel_Umaid_Bhawan_Palace_%282233393509%29.jpg/500px-1996_-218-20A_Jodhpur_Hotel_Umaid_Bhawan_Palace_%282233393509%29.jpg',
    price: 400000,
    Location: 'Jaipur, Rajasthan',
    Country: 'India',
  },
  {
    title: 'Modern Hill Cabin',
    desp: 'Glass-walled cabin offering sunrise views over lush valleys.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    price: 220000,
    Location: 'Mussoorie, Uttarakhand',
    Country: 'India',
  },
  {
    title: 'Desert Oasis Villa',
    desp: 'Luxury desert villa with infinity pool and starry night views.',
    image: 'https://imgs.search.brave.com/zjv10utUFqIAz_U1baMMLDaT5cSiStJBhutfTSfBK1g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTU1/NTk3NTc1L3Bob3Rv/L21hbnNpb24tZGVz/ZXJ0LXNvdXRod2Vz/dC12aWxsYS1hcmNo/aXRlY3R1cmUuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPW9X/SDVvNUtGZTBOLUdT/NVlfOEd0TmhNOXdE/Tk5RSnNiUlI2RUZP/bjVEWVk9',
    price: 350000,
    Location: 'Jaisalmer, Rajasthan',
    Country: 'India',
  },
  {
    title: 'Himalayan Retreat',
    desp: 'A cozy wooden cottage with panoramic mountain views and a fireplace.',
    image: 'https://imgs.search.brave.com/TCDT9d7G9taOnWC5XfFKeJ1ndL2ugHIMA0LlIilD9nw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9oaW1h/bGF5YW4tdHJhZGl0/aW9uYWwtaG91c2Ut/dHJhZGl0aW9uYWwt/aGltYWxheWFuLXdv/b2Rlbi1ob3VzZS1z/YW5rcmktcmFuZ2Ut/dXR0cmFraGFuZC1p/bmRpYS0xMjk0NzAy/OTAuanBn',
    price: 250000,
    Location: 'Manali, Himachal Pradesh',
    Country: 'India',
  },
  {
    title: 'Lakeview Villa',
    desp: 'Spacious villa overlooking the serene Naini Lake, ideal for family vacations.',
    image: 'https://imgs.search.brave.com/JYBte7EjYr_-W93tSzkHtqLCbisIRrQFsMW7cocLadc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/NjA1YTE2M2FkMWUx/Y2JjYmU0MzQxNmMv/NjYxODJlZWFiZDYz/MDhhN2VjMzZiM2M0/X0xha2UtVmlldy1W/aWxsYXMlMjAoMTcp/LmpwZw',
    price: 320000,
    Location: 'Nainital, Uttarakhand',
    Country: 'India',
  },
  {
    title: 'Urban Luxe Apartment',
    desp: 'Modern apartment with smart home features and skyline views.',
    image: 'https://images.unsplash.com/photo-1502005097973-6a7082348e28',
    price: 150000,
    Location: 'Bengaluru, Karnataka',
    Country: 'India',
  },
  {
    title: 'Goan Beach House',
    desp: 'Tropical beach house just 200m from the sea, with palm gardens.',
    image: 'https://imgs.search.brave.com/XtAQBQk0hmG1pcfBIt20iYSOHDR7VsZyXFyW3Do-X8Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5lYXNlbXl0cmlw/LmNvbS9tZWRpYS9I/b3RlbC9TSEwtMjQw/MzIzMTk2NjYxNjU2/My9Db21tb24vQ29t/bW9uWHZJdE1HLmpw/Zw',
    price: 180000,
    Location: 'Goa',
    Country: 'India',
  },
  {
    title: 'Houseboat Paradise',
    desp: 'Traditional Kerala houseboat with elegant interiors, floating on backwaters.',
    image: 'https://www.houseboating.org/cdn-cgi/image/format=auto,quality=75/https://assets.houseboating.org/new/State-Dock-1000-Paradise-Media-111-550x413.jpeg',
    price: 200000,
    Location: 'Alleppey, Kerala',
    Country: 'India',
  },
  {
    title: 'Tea Garden Cottage',
    desp: 'Charming cottage in the middle of tea estates, with colonial vibes.',
    image: 'https://imgs.search.brave.com/mmqxxbfykW-f8kNy3nTAeykspdVBQyAiwMI2yrqkN6w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzc2L2Qz/LzE3Lzc2ZDMxNzhl/OWZmMzdhMjk5NmFi/Mjk4MzBmNDVkZDQ2/LmpwZw',
    price: 210000,
    Location: 'Darjeeling, West Bengal',
    Country: 'India',
  },
  {
    title: 'Skyline Penthouse',
    desp: 'Penthouse suite with rooftop lounge, private bar, and city views.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
    price: 500000,
    Location: 'Mumbai, Maharashtra',
    Country: 'India',
  },
  {
    title: 'Forest Hideaway',
    desp: 'Eco-friendly home in dense forests, with natural wood interiors.',
    image: 'https://imgs.search.brave.com/79nMfNLHbqcdJ972JDUfcHlVTvYjyCFo6lt2pfb1pdI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/YXNwaW5hbGxmb3Vu/ZGF0aW9uLm9yZy9t/ZWRpYS8zNzIzL2lt/Z181OTMyX3N1ZS1l/ZGl0X3NtYWxsLmpw/Zz9jZW50ZXI9MC4z/NTIwNDA4MTYzMjY1/MzA2MSwwLjU3ODIz/MTI5MjUxNzAwNjc4/Jm1vZGU9Y3JvcCZx/dWFsaXR5PTc1Jndp/ZHRoPTkzNCZoZWln/aHQ9NDk1JnJuZD0x/MzIwMjQ5OTE2ODAw/MDAwMDA',
    price: 170000,
    Location: 'Coorg, Karnataka',
    Country: 'India',
  },
  {
    title: 'Riverside Bamboo House',
    desp: 'Handcrafted bamboo home by the riverside, perfect for nature lovers.',
    image: 'https://imgs.search.brave.com/jWFnzXWgJtLCRHRJhJVKfe72IGzCGPvPNivjLEC6X9A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9iYW1i/b28taG91c2UtMTU3/OTU0NzUuanBn',
    price: 140000,
    Location: 'Rishikesh, Uttarakhand',
    Country: 'India',
  }
];

import mongoose from "mongoose";

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/TripEase');
}

main().then(() => { console.log("connected to DATABASE successfully") }).catch((err) => { console.log(err) });

import Listing from "./models/Listings.js";
listings = listings.map(obj=>({...obj,owner:"6addb5b33423d1cb92069f24"}))
Listing.insertMany(listings).then((res) => {
    console.log(res)
}).catch(err => { console.log(err) }
)