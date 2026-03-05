const joi = require("joi");

const listingSchema = joi.object({
    title: joi.string().trim().required(),
    description: joi.string().max(150).trim().required(),
    url: joi.string().uri().allow("", null),
    price: joi.number().min(1).required(),
    location: joi.string().trim().required(),
    country: joi.string().trim().required()
}).required();



const reviewSchema = joi.object({
    comment: joi.string().max(150).trim().required(),
    rating: joi.number().min(1).max(5).required()
}).required();



module.exports = { listingSchema, reviewSchema };