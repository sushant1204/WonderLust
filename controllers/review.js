const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.addReview = async (req,res) => {
    let {id} = req.params;
    let {comment,rating} = req.body;
    console.log(id);
    let listing = await Listing.findById(id);
    // console.log("Listing to review:", listing);
    // console.log("Review Data:", { comment, rating });
    let newReview = new Review({
        comment : comment,
        rating : rating
    });
    newReview.auther = req.user._id;
    let savedReview = await newReview.save();
    listing.reviews.push(savedReview._id);
    let updatedListing = await listing.save();
    console.log("Added Review:", savedReview);
    console.log("Updated Listing with new Review:", updatedListing);
    res.redirect(`/listings/${id}`);
};

module.exports.deleteReview = async(req,res) => {
    let {id,reviewId} = req.params;
    let deletedReview = await Listing.findByIdAndUpdate(id,{$pull : {reviews : reviewId}});
    let result = await Review.findByIdAndDelete(reviewId);
    console.log(result);
    console.log(deletedReview);
    res.redirect(`/listings/${id}`);
};