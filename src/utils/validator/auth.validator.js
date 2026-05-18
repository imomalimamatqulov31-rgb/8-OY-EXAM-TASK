const Joi = require("joi");

const createUserValidation = Joi.object({
  fullname: Joi.string().min(3) .max(100).required() .messages({
      "string.empty": "Fullname bo'sh bo'lmasligi kerak",
      "string.min": "Fullname kamida 3 ta harf bo'lishi kerak"
    }),

  email: Joi.string().email().required() .messages({
      "string.email": "Email noto'g'ri formatda",
      "string.empty": "Email kiritilishi shart"
    }),

  password: Joi.string().min(6).max(30).required().messages({
      "string.min": "Password kamida 6 ta bo'lishi kerak"
    }),

  otp: Joi.string().length(6).optional(),

  otpTime: Joi.date().optional(),

  resetOtp: Joi.string() .optional().allow(null),

  resetOtpTime: Joi.date().optional().allow(null),

  is_Verified: Joi.boolean().optional(),

  refresh_token: Joi.string().optional().allow(null)
});

const profilevertificationValidator = Joi.object({
    email: Joi.string().email().required(),
    otp: Joi.string().max(6).required(),
});
const resendOtpValidator = Joi.object({
    email: Joi.string().email().required(),
});

const forgotPasswordValidator = Joi.object({
  email: Joi.string().email().required(),
});
const loginValidator = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
}); 


const resetPasswordValidator = Joi.object({
  email: Joi.string().email().required(),
  otp: Joi.string().required(),
  newPassword: Joi.string().min(6).required(),
});

module.exports = {
  createUserValidation, profilevertificationValidator, resendOtpValidator, forgotPasswordValidator, resendOtpValidator, loginValidator
};