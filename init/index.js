//initializing data into database
const mongoose = require("mongoose");
//require data
const initdata = require("./data.js");
//require model
const Listing = require("../models/l1isting.js");
//mongourl
const MONGO_URL = "mongodb://127.0.0.1:27017/kannaujattars";
//connecting database
main().then(()=>{
    console.log("connected to db");
})
.catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect(MONGO_URL);
}
//initialize database 
 const initDB = async()=>{
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("data initialized");
 }
 initDB();