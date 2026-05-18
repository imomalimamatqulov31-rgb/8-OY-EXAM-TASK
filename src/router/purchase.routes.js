const { Router } = require("express");
const purchaseController = require("../controllers/buy.controller");
const authGuard = require("../guard/auth.guard");

const purchaseRouter = Router()

purchaseRouter.post("/create", authGuard, purchaseController.CREATE_PURCHASE)
purchaseRouter.get("/all",authGuard, purchaseController.GET_MY_PURCHASES)


purchaseRouter.route("/:id")
.get(authGuard, purchaseController.GET_MY_PURCHASES)
.delete(authGuard, purchaseController.DELETE_PURCHASE)

module.exports = purchaseRouter