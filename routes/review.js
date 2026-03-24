const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAysnc.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema,reviewSchema}=require("../Schema.js");
const Listing = require("../models/listing");
const Reviews = require("../models/review.js");
const { isLoggedIn, isReviewAuthor } = require("../middleware.js");
const ReviewController=require("../controllers/reviews.js");
const validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    console.log(error)
    if(error){
        throw new ExpressError(400,error);
    }else{
        next();
    }
}
//reviews
//post route
router.post("/",isLoggedIn,validateReview,wrapAsync(ReviewController.CreateReview))
//delete Review route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(ReviewController.DeleteReview));
module.exports=router;
