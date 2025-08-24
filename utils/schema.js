const Joi = require("joi");

module.exports.schoolSchema = Joi.object({
    school: Joi.object({
        name: Joi.string().required(),
        address: Joi.string().required(),
        latitude: Joi.string().required(),
        longitude: Joi.string().required()
    }).required(),
});

module.exports.coordinateSchema = Joi.object({
    school: Joi.object({
        latitude: Joi.string().required(),
        longitude: Joi.string().required()
    }).required(),
})



