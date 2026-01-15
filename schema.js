const joi = require("joi");
module.exports.listingSchema = joi.object({
     listing : joi. object({
name: joi.string(). required(),
 description: joi.string().required(), 
 rate_500ml: joi.number().required().min(0), 
 rate_1kg: joi.number().required().min(0),
  photo: joi.string().allow("",null)
}). required (),
});

module.exports. reviewSchema = joi. object ({
    review: joi.object({
    rating: joi.number().required().min(1).max(5), 
    comment: joi.string().required()
}).required(),
});