const {schoolSchema, coordinateSchema}  = require("./utils/schema");

module.exports.validateSchool = (req, res, next) => {
    let {error} = schoolSchema.validate(req.body);
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(404, errMsg);
    }

    next();
};

module.exports.validateCoordinate = (req, res, next) => {
    let {error} = coordinateSchema.validate(req.body);
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(404, errMsg);
    }

    next();
};