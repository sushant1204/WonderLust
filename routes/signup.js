const express = require('express');
const router = express.Router({ mergeParams: true });
const methodOverride = require('method-override');
const { listingSchema, reviewSchema } = require("../public/validations/schema.js");
const joi = require("joi");
const ExpressError = require("../utils/expressError.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const User = require("../models/user.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const flash = require("connect-flash");
const { saveRedirectedUrl } = require("../middleware.js");

//controller
const signupController = require("../controllers/signup.js");

router.route("/signup")
//rendersignup
.get(signupController.showSignupPage)
//signin
.post(wrapAsync(signupController.signup));


router.route("/login")
//renderlogin
.get(signupController.loginPage)
//login
.post(saveRedirectedUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true, 
    }),
    signupController.login
);

//logout
router.get("/logout",signupController.logOut);



module.exports = router;