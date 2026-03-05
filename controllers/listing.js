const Listing = require("../models/listing.js");


module.exports.index = async (req, res) => {
    let allListings = await Listing.find({});
    res.render("./listings/index.ejs", { listings: allListings });
};

module.exports.renderNewForm = (req, res) => {
    res.render("./listings/new.ejs");
};

module.exports.createListing = async (req, res) => {
    let { title, description, url, price, location, country } = req.body;

    let newListing = new Listing({
        title,
        description,
        image: { url },
        price,
        location,
        country
    });
    newListing.owner = req.user._id;

    await newListing.save();

    res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    res.render("./listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let { title, description, url, price, location, country } = req.body;
    let updatedListing = await Listing.findByIdAndUpdate(id, {
        title: title,
        description: description,
        image: {
            url: url,
        },
        price: price,
        location: location,
        country: country
    }, { new: true, runValidators: true }
);
    console.log("Updated Listing:", updatedListing);
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    let result = await Listing.findByIdAndDelete(id).populate("reviews");
    console.log("Deleted Listing:", result);
    res.redirect("/listings");
};

module.exports.showListing =async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path : "reviews",populate : {path:"auther"}}).populate("owner");
    // console.log("Of Show route : ",listing);
    // console.log("listing - ",listing.owner._id);
    // console.log("req - ",res.locals.currUser);
    res.render("./listings/show.ejs", { listing });
};