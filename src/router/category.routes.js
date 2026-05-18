const { Router } = require("express");
const categoryController = require("../controllers/category.controller");
const authGuard = require("../guard/auth.guard");
const adminGuard = require("../guard/admin.guard");

const categoryRouter = Router()


categoryRouter.post("/create", adminGuard, authGuard, categoryController.CREATE_CATEGORY)
categoryRouter.get("/all", authGuard, categoryController.GET_CATEGORY) 
categoryRouter.route("/:id")
.get(authGuard, categoryController.GET_CATEGORY)
.delete(authGuard,adminGuard, categoryController.DELETE_CATEGORY)
.put(authGuard, adminGuard, categoryController.UPDATE_CATEGORY)

module.exports = categoryRouter