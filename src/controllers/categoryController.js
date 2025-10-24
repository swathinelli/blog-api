const Joi = require('joi');
const helper = require('../utils/helper');
const categoryCreateSchema = Joi.object({   
    name: Joi.string().required(),
    type: Joi.string().required(),
    is_active: Joi.boolean().optional()
 
})
const categoryUpdateSchema = Joi.object({
    name: Joi.string().required()
})

const subCategoryCreateSchema = Joi.object({
    name: Joi.string().required(),
    parent: Joi.string().required(),
    type: Joi.string().required(),
    is_active: Joi.boolean().optional()
});


module.exports = {
    verifyCreate,
    verifyUpdate,
    verifySubcategoryCreate
}


function verifyCreate(pp) { return helper.validator(pp, categoryCreateSchema) }
function verifyUpdate(pp) { return helper.validator(pp, categoryUpdateSchema) }
function verifySubcategoryCreate(pp) { return helper.validator(pp, subCategoryCreateSchema) }
