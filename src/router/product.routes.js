const { Router } = require("express");
const authGuard = require("../guard/auth.guard");
const adminGuard = require("../guard/admin.guard");
const productController = require("../controllers/product.controller");
const prodcutPhotoGuard = require("../guard/prodcut.photo.guard");

const productRouter = Router()
productRouter.post("/create", authGuard, prodcutPhotoGuard, productController.CREATE_PRODUCT)
productRouter.get("/all", authGuard, productController.GET_PRODUCT)
productRouter.get("/search", authGuard, productController.FIND_PRODUCT)

productRouter.route("/:id")
.get(authGuard,  productController.GET_PRODUCT)
.put(authGuard, adminGuard, productController.UPDATE_PRODUCT)
.delete(authGuard, adminGuard, productController.DELETE_PRODUCT)

module.exports = productRouter