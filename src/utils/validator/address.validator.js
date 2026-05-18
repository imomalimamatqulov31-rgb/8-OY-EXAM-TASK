const Joi = require("joi");

const createAddressValidator = Joi.object({
  user_id: Joi.number().integer().required(),
  country: Joi.string().required(),
  region: Joi.string().required(),
  city: Joi.string().required(),
  street: Joi.string().required(),
  zip_code: Joi.string().required(),
  is_default: Joi.boolean(),
});

module.exports ={ createAddressValidator};