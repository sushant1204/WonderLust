const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data1.js");

const mongo_url = "mongodb://127.0.0.1:27017/wonderlust";

main().then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.log(err);
})

async function main() {
  await mongoose.connect(mongo_url); 
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data1 = initData.data1.map((obj) => ({...obj,owner : '6989a48a8a20da22e1d28c49'}));
    await Listing.insertMany(initData.data1);
    console.log("Data Was Initialized");
}

initDB();
