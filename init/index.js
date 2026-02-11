const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js")

const MONO_URL = "mongodb://127.0.0.1:27017/Wanderlust"

main()
    .then(()=>{
        console.log("connected Db")
    }).catch((err)=>{
        console.log(err);
    })



async function main() {
  await mongoose.connect(MONO_URL);

}

const initDB = async ()=>{
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>({
        ...obj,
        owner : "692d8cc663910da1c69a71df", // default owner id
    }))
    await Listing.insertMany(initdata.data);
    console.log("initdata.data was initialised")
};

initDB();