require("dotenv").config();
const mongoose = require("mongoose");
const Alumni = require("../models/Alumni");

const data = [
  {
    name: "Animesh Dholey",
    batch: "2018-2021",
    degree: "BHM",
    currentPosition: "Hospital Administrator",
    company: "Apollo Hospitals",
    location: "Kolkata",
    email: "animesh@example.com",
  },
  {
    name: "Priya Sharma",
    batch: "2017-2020",
    degree: "MBA",
    currentPosition: "Marketing Manager",
    company: "Infosys",
    location: "Pune",
    email: "priya@example.com",
  },
  {
    name: "Ravi Das",
    batch: "2016-2019",
    degree: "BTech CSE",
    currentPosition: "Software Engineer",
    company: "TCS",
    location: "Bangalore",
    email: "ravi@example.com",
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to DB for seeding");

    await Alumni.deleteMany();
    await Alumni.insertMany(data);
    console.log("Seeded alumni data");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
seed();
