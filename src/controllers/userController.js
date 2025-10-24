const Joi = require('joi');
const helper = require('../utils/helper');

const userCreateSchema = Joi.object({   
    email: Joi.string().required(),
    password: Joi.string().required()
})


const userUpdateSchema = Joi.object({
    email: Joi.string().required(),
    password: Joi.string().required(),
})


const userCreateSchemaByAdmin = Joi.object({
    email: Joi.string().required(),
    password: Joi.string().required(),
    createdBy: Joi.string().required(),
    mobile_number: Joi.string().required(),
    name: Joi.string().required(),
    role: Joi.string().required(),
})

const userUpdateSchemaByAdmin = Joi.object({
    mobile_number: Joi.string().required(),
    name: Joi.string().required(),
    role: Joi.string().required(),
})

const updatePasswordByAdmin = Joi.object({
  password: Joi.string().min(6).required()
});


module.exports = {
    verifyCreate,
    verifyUpdate,
    verifyCreateAdmin,
    verifyUpdateAdmin,
    verifyUpdatePasswordByAdmin
}

function verifyCreate(pp) { return helper.validator(pp, userCreateSchema) }
function verifyUpdate(pp) { return helper.validator(pp, userUpdateSchema) }

function verifyCreateAdmin(pp) { return helper.validator(pp, userCreateSchemaByAdmin) }
function verifyUpdateAdmin(pp) { return helper.validator(pp, userUpdateSchemaByAdmin) }
function verifyUpdatePasswordByAdmin(pp) { return helper.validator(pp, updatePasswordByAdmin) }