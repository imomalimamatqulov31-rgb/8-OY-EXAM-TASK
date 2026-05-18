const { globalError } = require("shokhijakhon-error-handler");
const addressModel = require("../models/authorModel/address.model");
const { createAddressValidator } = require("../utils/validator/address.validator");

module.exports = {
    async CREATE_ADDRESS(req, res){
      try {
        const newAddress = {...req.body};

        await createAddressValidator.validateAsync(newAddress);
        const insertAddress = await addressModel.create(newAddress);

        return res.status(201).json({
            message: "Address successfully created",
            status: 201
        })

    }catch(err){
        return globalError(err, res)
    }


    },

    async GET_ADDRESS(req, res){
        try {
    const {id} = req.params;
            if(id){
                const findAddress = await addressModel.findByPk(id)
             
                if(!findAddress) throw new ClientError("Address not found", 404)
                    return res.json(findAddress
                );
            }
      let addresses = await addressModel.findAll()
      res.json(addresses)

        } catch (err) {
            return globalError(err, res)
        }
},
        async UPDATE_ADDRESS(req, res){
            try {
                
                    const {id} = req.params;
                    if(id){
                        const findAddress = await addressModel.findByPk(id);
                        if(!findAddress) throw new ClientError("Address not found", 404)
                            let updateData = req.body;
                        await findAddress.update(updateData)
                        return res.status(200).json({message: "Address successfully updated", status: 200})
                    }

            } catch (err) {
                return globalError(err, res)
            }
        },
        async DELETE_ADDRESS(req, res){
            try {
                const {id} = req.params;
                if(id){
                    const findAddress = await addressModel.findByPk(id);
                    if(!findAddress) throw new ClientError("Address not found", 404)
                    await findAddress.destroy()
                    return res.status(200).json({message: "Address successfully deleted", status: 200})
                }
            } catch (err) {
                return globalError(err, res)
            }
}}
