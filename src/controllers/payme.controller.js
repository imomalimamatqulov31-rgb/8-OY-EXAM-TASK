const {
  globalError,
  ClientError,
} = require("shokhijakhon-error-handler");

const paymentModel = require("../models/authorModel/payme.model");
const orderModel = require("../models/authorModel/order.model");

module.exports = {


  async CREATE_PAYMENT(req, res) {
    try {

const orderId =
Number(req.body.orderId);

const {
  transactionId,
  provider,
  amount
} = req.body;



    const order =
await orderModel.findByPk(orderId);

if (!order) {
  throw new ClientError(
    "Order not found",
    404
  );
}

if (Number(amount) !== Number(order.totalPrice)) {

  throw new ClientError(
    "Invalid payment amount",
    400
  );
}

   
      const oldPayment = await paymentModel.findOne({
        where: {
          transactionId
        }
      });

      if (oldPayment) {
        throw new ClientError(
          "Transaction already exists",
          400
        );
      }


      const payment = await paymentModel.create({
        orderId,
        transactionId,
        provider,
        amount,
        state: "pending",
      });

      

      return res.status(201).json({
        message: "Payment created successfully",
        data: payment,
      });

    } catch (err) {
      return globalError(err, res);
    }
  },




  async GET_PAYMENTS(req, res) {
    try {

      const payments = await paymentModel.findAll({
        include: [
          {
            model: orderModel,
            as: "order"
          }
        ]
      });

      return res.status(200).json({
        message: "Payments list",
        data: payments,
      });

    } catch (err) {
      return globalError(err, res);
    }
  },



  async GET_ONE_PAYMENT(req, res) {
    try {

      const { id } = req.params;

      const payment = await paymentModel.findByPk(id, {
        include: [
          {
            model: orderModel,
            as: "order"
          }
        ]
      });

      if (!payment) {
        throw new ClientError(
          "Payment not found",
          404
        );
      }

      return res.status(200).json({
        data: payment,
      });

    } catch (err) {
      return globalError(err, res);
    }
  },


  async UPDATE_PAYMENT(req, res) {
  try {

    const { id } = req.params;

    const payment =
      await paymentModel.findByPk(id);

    if (!payment) {
      throw new ClientError(
        "Payment not found",
        404
      );
    }

    const state = req.body.state;

    if (!state) {
      throw new ClientError(
        "state is required",
        400
      );
    }

    payment.state = state;

    payment.paidAt =
      state === "paid"
        ? new Date()
        : null;

    await payment.save();

    if (state === "paid") {
      await orderModel.update(
        { status: "paid" },
        { where: { id: payment.orderId } }
      );
    }

    return res.status(200).json({
      message: "Payment updated successfully",
      data: payment,
    });

  } catch (err) {
    return globalError(err, res);
  }
},



  async DELETE_PAYMENT(req, res) {
    try {

      const { id } = req.params;

      const payment = await paymentModel.findByPk(id);

      if (!payment) {
        throw new ClientError(
          "Payment not found",
          404
        );
      }

      await payment.destroy();

      return res.status(200).json({
        message: "Payment deleted successfully",
      });

    } catch (err) {
      return globalError(err, res);
    }
  },

};