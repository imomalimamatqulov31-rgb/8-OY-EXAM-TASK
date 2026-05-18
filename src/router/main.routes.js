const { Router } = require("express");
const authRouter = require("./auth.routes");
const bookRouter = require("./product.routes");
const productRouter = require("./product.routes");
const purchaseRouter = require("./purchase.routes");
const addressRouter = require("./address.routes");
const categoryRouter = require("./category.routes");
const orderRouter = require("./order.routes");
const paymeRouter = require("./payme.routes");


const mainRouter = Router()

mainRouter.use("/users", authRouter)
mainRouter.use("/products", productRouter)
mainRouter.use("/purchases", purchaseRouter)
mainRouter.use("/addresses", addressRouter)
mainRouter.use("/categories",categoryRouter)
mainRouter.use("/orders", orderRouter)
mainRouter.use("/payme", paymeRouter)

module.exports = mainRouter