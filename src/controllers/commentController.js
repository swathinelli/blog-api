const Joi = require('joi');
const helper = require('../utils/helper');

const commentCreateSchema = Joi.object({   
    articleId: Joi.string().optional(),
    content: Joi.string().optional(),
    userId: Joi.string().optional()
   

})
const commentUpdateSchema = Joi.object({
    articleId: Joi.string().optional(),
    content: Joi.string().optional(),
    userId: Joi.string().optional()
})


module.exports = {
    verifyCreate,
    verifyUpdate
}


function verifyCreate(pp) { return helper.validator(pp, commentCreateSchema) }
function verifyUpdate(pp) { return helper.validator(pp, commentUpdateSchema) }