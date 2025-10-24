const Joi = require('joi');
const helper = require('../utils/helper');
const blogCreateSchema = Joi.object({   
    title: Joi.string().required(),
    content: Joi.string().required(),
    category: Joi.string().required(),
    author: Joi.string().required(),
    tags: Joi.array().items(Joi.string()).required()
})
const blogtUpdateSchema = Joi.object({
    title: Joi.string().required(),
    content: Joi.string().required(),
    category: Joi.string().required(),
    tags: Joi.array().items(Joi.string()).required()
})


module.exports = {
    verifyCreate,
    verifyUpdate
}


function verifyCreate(pp) { return helper.validator(pp, blogCreateSchema) }
function verifyUpdate(pp) { return helper.validator(pp, blogtUpdateSchema) }