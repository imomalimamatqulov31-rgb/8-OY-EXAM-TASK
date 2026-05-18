const { Router } = require("express");
const paymeController = require("../controllers/payme.controller");
const authGuard = require("../guard/auth.guard");
const adminGuard = require("../guard/admin.guard");

const paymeRouter = Router()

paymeRouter.post("/create", authGuard, paymeController.CREATE_PAYMENT)
paymeRouter.get("/all", authGuard, paymeController.GET_PAYMENTS)
paymeRouter.route("/:id")
.put(authGuard, paymeController.UPDATE_PAYMENT)
.delete(authGuard, adminGuard, paymeController.DELETE_PAYMENT)
.get(authGuard, paymeController.GET_PAYMENTS)

module.exports = paymeRouter
