const express = require('express');

const router = express.Router({ mergeParams: true });
const methodOverride = require('method-override');
const { cloudinary, storage } = require("../cloudconfig.js");
const multer = require('multer');
const upload = multer({ storage });
const path = require("path");
const { listingSchema } = require("../public/validations/schema.js");
const joi = require("joi");
const ExpressError = require("../utils/expressError.js");
const wrapAsync = require("../utils/wrapAsync.js");

const mongo_url = "mongodb://127.0.0.1:27017/wonderlust";
const Listing = require("../models/listing.js");
const data = require("../init/data.js");
const { log } = require('console');
const { isLoggedIn } = require("../middleware.js");
const { isOwner } = require("../middleware.js");



//controller
const listingController = require("../controllers/listing.js");


const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        throw new ExpressError(400, error.details.map(el => el.message).join(", "));
    }

    next();
};

router.route("/")
    //index route
    .get(wrapAsync(listingController.index))
    //create route
    // .post(isLoggedIn,validateListing,wrapAsync(listingController.createListing));
    .post(upload.single('image'), (req, res) => {
        console.log("Received POST request with body:", req.body);
        res.send(req.file);

    });


//new Listing route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router.route("/:id")
    //update route
    .put(isLoggedIn, isOwner, validateListing, wrapAsync(listingController.updateListing))
    //Delete route
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing))
    //Show route
    .get(wrapAsync(listingController.showListing));

//edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.editListing));


module.exports = router;