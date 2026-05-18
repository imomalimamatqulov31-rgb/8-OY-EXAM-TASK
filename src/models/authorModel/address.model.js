const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const addressModel = sequelize.define("address", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  country: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  region: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  city: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  street: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  zip_code: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  is_default: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  }
}, {
  tableName: "addresses",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: false
});

module.exports = addressModel;