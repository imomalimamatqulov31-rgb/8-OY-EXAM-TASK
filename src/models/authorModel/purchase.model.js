const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const purchaseModel = sequelize.define("purchase", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

   count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: 1
    }
  }
}, {
  tableName: "purchases",
  timestamps: true
});

module.exports = purchaseModel;