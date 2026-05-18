const Joi = require("joi");

const createPurchaseValidator = Joi.object({
product_id: Joi.number().required()
  })

module.exports = { createPurchaseValidator};