const { Router } = require("express");
const addressController = require("../controllers/address.controller");
const authGuard = require("../guard/auth.guard");

const addressRouter = Router()


addressRouter.post("/create", authGuard, addressController.CREATE_ADDRESS)
addressRouter.get("/all", authGuard, addressController.GET_ADDRESS)

addressRouter.route("/:id")
.get(authGuard, addressController.GET_ADDRESS)
.delete(authGuard, addressController.DELETE_ADDRESS)
.put(authGuard, addressController.UPDATE_ADDRESS)

module.exports = addressRouter