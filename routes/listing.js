const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAysnc.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("../Schema.js");
const Listing = require("../models/listing");
const {isLoggedIn, isOwner}=require("../middleware.js");


const listingController=require("../controllers/listings.js");

const multer  = require('multer')
const {storage}=require("../CloudConfig.js")
const upload = multer({storage});

const validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    console.log(error)
    if(error){
        throw new ExpressError(400,error);
    }else{
        next();
    }
}
//index Route
router.get("/", wrapAsync(listingController.index));

//new Listing
router.get("/new",isLoggedIn,(listingController.renderNewForm));
//show Route
router.get("/:id",wrapAsync(listingController.showListing));
//create route
router.post("/",
    isLoggedIn,
    upload.single('listing[image]'),
    wrapAsync(listingController.createListing));

//edit
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));
//update
router.put("/:id",
    isLoggedIn,
    upload.single('listing[image]'),
    isOwner,
    wrapAsync(listingController.UpdateListing));
//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.DeleteListing));

module.exports=router;