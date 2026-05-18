


const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const orderModel = sequelize.define("Order", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
   
  },

  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    
  },

  addressId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    
  },

  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },

  totalPrice: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM(
      "pending",
      "processing",
      "delivered",
      "cancelled",
       
    ),
    defaultValue: "pending",
  },

  paymentMethod: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = orderModel;