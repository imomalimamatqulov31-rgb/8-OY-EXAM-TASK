const { globalError, ClientError } = require("shokhijakhon-error-handler");
const path = require("node:path");
const { createProductValidator } = require("../utils/validator/product.validator");
const productModel = require("../models/authorModel/product.model");

module.exports = {
    async CREATE_PRODUCT(req, res){
    try {
        const newProduct = {...req.body};

        await createProductValidator.validateAsync(newProduct);
            newProduct.quantity = newProduct.quantity  ?? 1;



        if (req.files?.product_image) {
            const file = req.files.product_image;

         await file.mv(
    path.join(process.cwd(), "uploads", "productPhotos", req.filename)
);

            newProduct.product_image = req.filename;
        }

        const insertProduct = await productModel.create(newProduct);

        return res.status(201).json({
            message: "Product successfully created",
            status: 201
        });

    } catch (err) {
        return globalError(err, res);
    }
},
      async GET_PRODUCT(req, res){
        try {
             const {id} = req.params;
            if(id){
                const findProduct = await productModel.findByPk(id)
             
                if(!findProduct) throw new ClientError("Product not found", 404)
                    return res.json(findProduct
                );
            }
      let products = await productModel.findAll()
      res.json(products)

        } catch (err) {
            return globalError(err, res)
        }
    },
      async UPDATE_PRODUCT(req, res){
        try {
             const {id} = req.params;
            if(id){
                const findProduct = await productModel.findByPk(id);
                if(!findProduct) throw new ClientError("Product not found", 404)
                    let updateData = req.body;
                await findProduct.update(updateData)
                return res.status(200).json({message: "Product successfully updated", status: 200})
 }     
        } catch (err) {
            return globalError(err, res)
        }
    },
      async DELETE_PRODUCT(req, res){
        try {
               const {id} = req.params;
            if(id){
                const findProduct = await productModel.findByPk(id);
                if(!findProduct) throw new ClientError("Product not found", 404)
                 await findProduct.destroy()
   return  res.status(200).json({message: "Product successfully deleted", status: 200})}
            
        } catch (err) {
            return globalError(err, res)
        }
    },
      async FIND_PRODUCT(req, res) {
    try {

      const { search } = req.query;


      if (!search) {
        const products =
          await productModel.findAll();

        return res.json({
          message: "All products",
          data: products,
        });
      }

      const products =
        await productModel.findAll({
          where: {
            product_name: {
              [Op.iLike]: `%${search}%`
            }
          }
        });

      return res.json({
        message: "Search results",
        data: products,
      });

    } catch (err) {
      return globalError(err, res);
    }
  },
}