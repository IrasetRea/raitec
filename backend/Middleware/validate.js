/*const httpError = require('../');

function validate(schema){
    return (req, res, next) => {
        const {error} = schema.validate(req.body,{abortEarly: false});
        if(error){
            const detalle= error.details.map((d) => d.message).join(', ');
            return next(httpError(400, detalle));
        }
        next();
    }
}

module.exports = validate;*/