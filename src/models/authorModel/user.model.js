const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const userModel = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    fullname: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    role: {
      type: DataTypes.ENUM("admin", "user"),
      allowNull: false,
      defaultValue: "user",
    },
    user_image: {
    type: DataTypes.STRING
    
    },

    otp: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    otpTime: {
      type: DataTypes.DATE,
      allowNull: true,
    },

    resetOtp: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },

    resetOtpTime: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null,
    },

    is_Verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    refresh_token: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

module.exports =  userModel 