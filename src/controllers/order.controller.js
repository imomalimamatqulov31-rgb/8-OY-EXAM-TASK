
const {
  globalError,
  ClientError,
} = require("shokhijakhon-error-handler");

const { orderValidation } = require("../utils/validator/order.validator");

const orderModel = require("../models/authorModel/order.model");
const productModel = require("../models/authorModel/product.model");
const addressModel = require("../models/authorModel/address.model");
const userModel = require("../models/authorModel/user.model");

module.exports = {

async CREATE_ORDER(req, res) {
  try {

    if (!req.user || !req.user.sub) {
      throw new ClientError("Unauthorized", 401);
    }

    const userId = req.user.sub;

    const { productId, addressId, paymentMethod } = req.body;

    const quantity = req.body.quantity || 1;

    const findProduct = await productModel.findByPk(productId);
    if (!findProduct) {
      throw new ClientError("Product not found", 404);
    }

    const findAddress = await addressModel.findByPk(addressId);
    if (!findAddress) {
      throw new ClientError("Address not found", 404);
    }


    let order = await orderModel.findOne({
      where: {
        userId: userId,
        productId: productId,
        addressId: addressId,
        status: "pending"
      }
    });

    if (order) {

      order.quantity += quantity;

      order.totalPrice =
        order.quantity * findProduct.product_price;

      await order.save();

    } else {

      order = await orderModel.create({
        userId,
        productId,
        addressId,
        paymentMethod,
        quantity,
        totalPrice: findProduct.product_price * quantity,
        status: "pending"
      });
    }

    const result = await orderModel.findOne({
      where: { id: order.id },
      include: [
        {
          model: productModel,
          as: "product",
          attributes: ["id", "product_name", "product_price"]
        }
      ]
    });

    return res.status(200).json({
      message: "Cart updated successfully",
      data: result
    });

  } catch (err) {
    return globalError(err, res);
  }
},
  async GET_MY_ORDERS(req, res) {
    try {

      if (!req.user || !req.user.sub) {
        throw new ClientError("Unauthorized", 401);
      }

      const orders = await orderModel.findAll({
        where: {
          userId: req.user.sub,
        },
      });
      

      return res.json({
        message: "My orders",
        data: orders,
      });

    } catch (err) {
      return globalError(err, res);
    }
  },


  async UPDATE_ORDER(req, res) {
    try {

      if (!req.user || !req.user.sub) {
        throw new ClientError("Unauthorized", 401);
      }

      const { id } = req.params;

      const findOrder = await orderModel.findOne({
        where: {
          id,
          userId: req.user.sub,
        },
      });

      if (!findOrder) {
        throw new ClientError("Order not found", 404);
      }

      await findOrder.update(req.body);

      return res.status(200).json({
        message: "Order updated successfully",
      });

    } catch (err) {
      return globalError(err, res);
    }
  },


  async DELETE_ORDER(req, res) {
    try {

      if (!req.user || !req.user.sub) {
        throw new ClientError("Unauthorized", 401);
      }

      const { id } = req.params;

      const findOrder = await orderModel.findOne({
        where: {
          id,
          userId: req.user.sub,
        },
      });

      if (!findOrder) {
        throw new ClientError("Order not found", 404);
      }

      await findOrder.destroy();

      return res.status(200).json({
        message: "Order deleted successfully",
      });

    } catch (err) {
      return globalError(err, res);
    }
  },
};