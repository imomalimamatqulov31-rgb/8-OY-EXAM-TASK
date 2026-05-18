const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { createPurchaseValidator } = require("../utils/validator/purchase.validator");
const purchaseModel = require("../models/authorModel/purchase.model");
const { productModel } = require("../models");

module.exports = {


  async CREATE_PURCHASE(req, res) {
    try {
     try {
  const { product_id } = req.body;

  await createPurchaseValidator.validateAsync({ product_id });

  const userId = req.user.sub;

  const findProduct = await productModel.findByPk(product_id);
  if (!findProduct) throw new ClientError("Product not found", 404);

  let purchase = await purchaseModel.findOne({
    where: { product_id, user_id: userId }
  });

  if (purchase) {
    purchase.count += 1;
    await purchase.save();
  } else {
    purchase = await purchaseModel.create({
      product_id,
      user_id: userId,
      count: 1
    });
  }

  const total_price = purchase.count * findProduct.product_price;

  return res.status(201).json({
    message: "Added to cart",
    data: {
      ...purchase.toJSON(),
      product: findProduct,
      total_price
    }
  });

} catch (err) {
  return globalError(err, res);
}

    } catch (err) {
      return globalError(err, res);
    }
  },



async GET_MY_PURCHASES(req, res) {
  try {
    const userId = req.user.sub;

    const purchases = await purchaseModel.findAll({
      where: { user_id: userId },
      include: [
        {
          model: productModel,
          as: "product"
        }
      ]
    });

    if (!purchases.length) {
      return res.status(200).json({
        message: "Cart is empty",
        data: [],
        total_sum: 0
      });
    }

    const result = purchases.map(item => {
      const product = item.product;

      return {
        id: item.id,
        count: item.count,
        product: product,
        total_price: product
          ? item.count * product.product_price
          : 0
      };
    });

    const total_sum = result.reduce(
      (sum, item) => sum + item.total_price,
      0
    );

    return res.status(200).json({
      message: "My cart",
      data: result,
      total_sum
    });

  } catch (err) {
    return globalError(err, res);
  }
},







  async DELETE_PURCHASE(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user.sub;

      const findPurchase = await purchaseModel.findByPk(id);

      if (!findPurchase) {
        throw new ClientError("Purchase item not found", 404);
      }

      if (findPurchase.user_id !== userId) {
        throw new ClientError("Forbidden", 403);
      }

      await findPurchase.destroy();

      return res.status(200).json({
        message: "Removed from cart",
        status: 200
      });

    } catch (err) {
      return globalError(err, res);
    }
  }

};