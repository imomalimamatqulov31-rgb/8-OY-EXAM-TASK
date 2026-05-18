const { Router } = require("express");
const authController = require("../controllers/auth.controller");

const authRouter = Router()

authRouter.post("/create", authController.REGISTER)
authRouter.use("/verify", authController.VERIFY)
authRouter.use("/resend/otp", authController.RESEND_OTP)
authRouter.post("/forgot/password", authController.FORGOT_PASSWORD);
authRouter.post("/reset/password", authController.RESET_PASSWORD);
authRouter.post("/login", authController.LOGIN)
authRouter.post("/refresh", authController.REFRESH)
authRouter.put("/update/profile/:id", authController.UPDATE_PROFILE)
authRouter.delete("/delete/profile/:id", authController.DELETE_PROFILE)
module.exports = authRouter