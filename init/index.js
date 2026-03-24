const express=require("express");
const mongoose=require('mongoose');
const initdata=require("./data.js");
const Listing=require("../models/listing.js")

const url='mongodb://127.0.0.1:27017/wanderlust'
main()
.then(()=>{
    console.log("connected to db");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(url);
}

const initdb=async ()=>{
    await Listing.deleteMany({});
    initdata.data= initdata.data.map((obj)=>({...obj, owner:"69ae5876a1d650b38afc4e5c"}))
    await Listing.insertMany(initdata.data);
    console.log("data was initialization");
}
initdb();