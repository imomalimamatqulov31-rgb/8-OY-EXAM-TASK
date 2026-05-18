const { Router } = require("express");
const orderController = require("../controllers/order.controller");
const authGuard = require("../guard/auth.guard");
const adminGuard = require("../guard/admin.guard");

const orderRouter = Router()


orderRouter.post("/create", authGuard, orderController.CREATE_ORDER)
orderRouter.get("/all", authGuard, orderController.GET_MY_ORDERS)


orderRouter.route("/:id")
.put(authGuard, orderController.UPDATE_ORDER)
.delete(authGuard, adminGuard, orderController.DELETE_ORDER)
.put(authGuard, adminGuard, orderController.UPDATE_ORDER)




module.exports = orderRouter