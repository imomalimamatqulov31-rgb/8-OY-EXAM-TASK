const Joi = require("joi");

const createCategoryValidator = Joi.object({
category_name: Joi.string().required(),

  })

module.exports = { createCategoryValidator};