const express=require("express");
const router=express.Router();
const User=require("../models/user.js");
const wrapAysnc = require("../utils/wrapAysnc.js");
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const UserController=require("../controllers/users.js")
router.get("/signup", UserController.renderSignupForm);

router.post("/signup",wrapAysnc(UserController.signup))

router.get("/login",UserController.renderLoginForm);

router.post("/login",
    saveRedirectUrl,
    passport.authenticate("local",{
        failureRedirect: "/login",
        failureFlash:true
    }),
    UserController.login
    )

router.get("/logout",UserController.logout);

module.exports=router;