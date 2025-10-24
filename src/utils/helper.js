const Joi = require('joi');

function validator(passdata, modelSchema) {
const { error, value } = modelSchema.validate(passdata,{ abortEarly: false });
      let data = {
            error: {},
            data: {}
        };

if (error) {
    let errmsg =  [...error.details.map(err => ({
        field: err.path.join('.'),  
        message: err.message
    }))];
    data.error = errmsg;
    return data;
}else {
    data.data = value;
    return data;
}


    // return Joi.validate(data, modelSchema, { abortEarly: false }, (err, value) => {
    //     console.log(data, modelSchema);
    //     let data = {
    //         errors: {},
    //         data: {}
    //     };
    //     if (err) {
    //         err.details.forEach(err => {
    //             let temp = { [err.message.split('"')[1]]: err.message }
    //             data.errors = { ...data.errors, ...temp }
    //         })
    //         return data
    //     }
    //     else {
    //         data.data = { ...value }
    //         return data
    //     }
    // });
}

module.exports = { validator }
