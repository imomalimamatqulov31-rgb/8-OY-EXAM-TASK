const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const paymentModel = sequelize.define("Payment", {

  orderId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "order_id",
  },

  transactionId: {
    type: DataTypes.STRING,
    allowNull: false,
    field: "transaction_id",
  },

  provider: {
    type: DataTypes.ENUM(
      "payme",
      "click",
      "cash"
    ),
    defaultValue: "payme",
  },

  amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },

  state: {
    type: DataTypes.ENUM(
      "pending",
      "paid",
      "cancelled",
      "failed"
    ),
    defaultValue: "pending",
  },

  paidAt: {
    type: DataTypes.DATE,
    allowNull: true,
    field: "paid_at",
  },

}, {

  tableName: "payments",

  timestamps: true,



});

module.exports = paymentModel;