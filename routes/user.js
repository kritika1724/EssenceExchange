const express = require("express");
const router2 = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const User = require("../models/user.js"); 
const ExpressError = require("../utils/ExpressError");
// const userSchema = require("../schema/");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../Controllers/user.js");
//signup
router2.route("/signup")
.get(wrapAsync(userController.signupget))
.post( wrapAsync(userController.signuppost));
//login
router2.route("/login")
.get( wrapAsync(userController.loginget))
.post(passport. authenticate("local", 
    {failureRedirect: "/login", failureFlash: true,
}),
wrapAsync(userController.loginpost)
);
//logout
router2.get("/logout",wrapAsync(userController.logout));
module.exports = router2; 