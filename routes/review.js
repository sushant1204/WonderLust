const express = require('express');
const router = express.Router({ mergeParams: true });
const methodOverride = require('method-override');
const {listingSchema, reviewSchema } = require("../public/validations/schema.js");
const joi = require("joi");
const ExpressError = require("../utils/expressError.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const {isLoggedIn,isOwner} = require("../middleware.js");

//controller
const reviewController = require("../controllers/review.js");

const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error.details.map(el => el.message).join(", "));
    }

    next();
};

//Add Review route
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.addReview));

//delete review route
router.delete("/:reviewId",isLoggedIn,wrapAsync(reviewController.deleteReview));

module.exports = router;
