const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { createCategoryValidator } = require("../utils/validator/category.validator");
const { categoryModel } = require("../models");

module.exports  = {
    async CREATE_CATEGORY(req, res) {

        try {

            const newCatgory = {...req.body};

            await createCategoryValidator.validateAsync(newCatgory);
            const insertCategory = await categoryModel.create(newCatgory);

            return res.status(201).json({
                message: "Category successfully created",
                status: 201
            })
            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
        async GET_CATEGORY(req, res) {

        try {
            const {id} = req.params;
            if(id){
                const findCategory = await categoryModel.findByPk(id) 
                if(!findCategory) throw new ClientError("Category not found", 404)
                    return res.json(findCategory
                );
            }
        let categories = await categoryModel.findAll()
        res.json(categories)

            

        } catch (err) {
            return globalError(err, res)
            
        }
    },
        async UPDATE_CATEGORY(req, res) {

        try {

            const {id} = req.params;
            if(id){
                const findCategory = await categoryModel.findByPk(id);
                if(!findCategory) throw new ClientError("Category not found", 404)
                    let updateData = req.body;
                await findCategory.update(updateData)
                return res.status(200).json({message: "Category successfully updated", status: 200})
            }
            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
        async DELETE_CATEGORY(req, res) {

        try {
            
            const {id} = req.params;
            if(id){
                const findCategory = await categoryModel.findByPk(id);
                if(!findCategory) throw new ClientError("Category not found", 404)
                 await findCategory.destroy()
   return  res.status(200).json({message: "Category successfully deleted", status: 200})}
        } catch (err) {
            return globalError(err, res)
            
        }
    }
}