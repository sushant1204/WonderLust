const mongoose = require("mongoose");
const Review = require("./review");

const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        maxlength: 150
    },
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://img.freepik.com/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694115.jpg",
            set: (v) =>
                v === ""
                    ? "https://img.freepik.com/free-photo/luxurious-villa-with-modern-architectural-design_23-2151694115.jpg"
                    : v
        }
    },
    price: {
        type: Number,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    stars : {
        type : Number,
        required : false,
    },
    reviews : [
        {
            type: Schema.Types.ObjectId,
            ref : "Review",
        },
    ],
    owner : {
        type : Schema.Types.ObjectId,
        ref:"User",
    }
});

//mongo middleware
listingSchema.post("findOneAndDelete",async (data) => {
    if(data && data.reviews.length) {
        let result = await Review.deleteMany({_id : {$in : data.reviews}});
        console.log("Deleted associated reviews:", result);
    }
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;