const express = require("express");
const router2 = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const User = require("../models/user.js"); 
const ExpressError = require("../utils/ExpressError");
// const userSchema = require("../schema/");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

module.exports.signupget = async(req,res)=>{
res.render("users/signup.ejs");
};
module.exports.signuppost = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const user = new User({ username, email });
        const registeredUser = await User.register(user, password);
        req.login(registeredUser,(err)=>{
            if(err){return next(err);}
            req.flash("success", "Signup successful!");
        res.redirect("/listings"); // redirect to login page after signup
        });
    } catch (err) {
        req.flash("error", err.message); // set error message
        res.redirect("/signup"); // go back to signup on error
    }
};

//login
module.exports.loginget = async(req, res) => {
     res. render ("users/login.ejs");
};
module.exports.loginpost = async (req, res)=>{
req. flash("success", "Welcome!"); 
res.redirect ("/listings");
};

//logout
module.exports.logout = async(req,res,next)=>{
req.logout((err) => {if(err){next(err);}
req. flash("success", "you are logged out!"); res. redirect("/");
});
};