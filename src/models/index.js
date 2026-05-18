
const userModel = require("./authorModel/user.model");
const purchaseModel = require("./authorModel/purchase.model");
const addressModel = require("./authorModel/address.model");
const categoryModel = require("./authorModel/category.model");
const productModel = require("./authorModel/product.model");
const orderModel = require("./authorModel/order.model");
const paymentModel = require("./authorModel/payme.model");

orderModel.hasMany(paymentModel, {
  foreignKey: "order_id",
  as: "payments"
});

paymentModel.belongsTo(orderModel, {
  foreignKey: "order_id",
  as: "order"
});



orderModel.belongsTo(productModel, {
  foreignKey: "productId",
  as: "product"
});

productModel.hasMany(orderModel, {
  foreignKey: "productId",
  as: "orders"
});

purchaseModel.belongsTo(productModel, {
 foreignKey: "product_id",
  as: "product"
});

productModel.hasMany(purchaseModel, {
  foreignKey: "product_id",
  as: "purchases"
});


userModel.hasMany(purchaseModel, { foreignKey: "user_id" });
purchaseModel.belongsTo(userModel, { foreignKey: "user_id" });






categoryModel.hasMany(productModel, {
    foreignKey: "category_id",
    onDelete: "CASCADE",
});

productModel.belongsTo(categoryModel, {
    foreignKey: "category_id",
});




module.exports = {userModel,   purchaseModel, categoryModel, productModel, orderModel, addressModel, paymentModel}
