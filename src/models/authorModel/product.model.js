const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const productModel = sequelize.define("products", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement:true
    },
    product_name: {
         type: DataTypes.STRING,
         allowNull: false
    },
    product_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
   
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },


    product_image: {
        type: DataTypes.STRING
    },
 

    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: {
            min: 0
        }
    },

    category_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    }


},{
    tableName: "products",
    timestamps: true
})

module.exports = productModel