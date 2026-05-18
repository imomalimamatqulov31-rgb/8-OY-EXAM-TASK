const { DataTypes } = require("sequelize");
const { sequelize } = require("../../lib/db.service");

const categoryModel = sequelize.define("categories", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement:true
    },
    category_name: {
         type: DataTypes.STRING,
         allowNull: false
    },
    category_description: {
        type: DataTypes.DECIMAL(10, 2),
    
    },
   
  

 



},{
    tableName: "categories",
    timestamps: true
})

module.exports = categoryModel