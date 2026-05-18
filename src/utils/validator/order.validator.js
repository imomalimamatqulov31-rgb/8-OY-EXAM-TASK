const Joi = require("joi");

const orderValidation = Joi.object({
userId: Joi.number()
    .integer()
    .required(),

  addressId: Joi.number()
    .integer()
    .required(),

    productId: Joi.number()
      .integer()
      .required(),

  totalPrice: Joi.number()
    .positive()
    .required(),

    quantity: Joi.number()
    .integer()
    .positive()
,

  status: Joi.string()
    .valid(
      "pending",
      "processing",
      "delivered",
      "cancelled",
   
    )
    .optional(),

  paymentMethod: Joi.string()
    .valid(
      "cash",
      "card",
      "payme",
      "click"
    )
    .required(),
});

module.exports = { orderValidation };