const Joi = require("joi");

const createProductValidator = Joi.object({
  product_name: Joi.string().min(3).max(100).required().messages({
   "string.empty": "Product name bo'sh bo'lmasligi kerak",
    "string.min": "Product name kamida 3 ta harf bo'lishi kerak"
  }),

  product_price: Joi.number().required(),
   user_id: Joi.number().required(),
    category_id: Joi.number().required()


});

module.exports = { createProductValidator };