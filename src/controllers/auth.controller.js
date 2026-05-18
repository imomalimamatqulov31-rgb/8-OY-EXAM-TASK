const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { createUserValidation, profilevertificationValidator, resendOtpValidator, forgotPasswordValidator, loginValidator } = require("../utils/validator/auth.validator");
const userModel = require("../models/authorModel/user.model");
const { hash, compare } = require("bcrypt");
const path = require("path")
const { otpGenerator } = require("../utils/generators/otp.generator");
const emailService = require("../lib/mail.service");
const jwtService = require("../lib/jwt.service");


module.exports = {
    async REGISTER(req, res){
        try {
            let newUser = req.body;
            await createUserValidation.validateAsync(newUser)
    let findUser = await userModel.findOne({ where: { email: newUser.email }});
            if(findUser) throw new ClientError("User already exists", 400)
                newUser.password = await hash(newUser.password, 10)
            let{otp, otpTime} = await otpGenerator()
            await emailService(newUser.email, otp)
              if (req.files?.user_image) {
      const file = req.files.user_image;
      const fileName = Date.now() + "_" + file.name;

      await file.mv(
        path.join(process.cwd(), "uploads", "userPhotos", fileName)
      );

      newUser.user_image = fileName;
    }
        
            await userModel.create({...newUser, otp, otpTime})
              return res.status(201).json({ message: "User registered successfully", status: 201 });
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async UPDATE_PROFILE(req, res){
        try {
              const {id} = req.params;
            if(id){
                const findUser = await userModel.findByPk(id);
                if(!findUser) throw new ClientError("User not found", 404)
                    let updateData = req.body;
                await findUser.update(updateData)
                return res.status(200).json({message: "Profile successfully updated", status: 200})}     

            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async DELETE_PROFILE(req, res){
        try {
            
            const {id} = req.params;
            if(id){
                const findUser = await userModel.findByPk(id);
                if(!findUser) throw new ClientError("User not found", 404)
                  await userModel.destroy({where: {id: req.params.id}})
                return res.status(200).json({message: "Profile successfully deleted", status: 200})}
            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async VERIFY(req, res){
        try {
            let profileData = req.body
            await profilevertificationValidator.validateAsync(profileData)
             let findUser = await userModel.findOne({ where: { email: profileData.email }});
                if(!findUser){throw new ClientError("User not found", 404)}
                  let currentDate = Date.now();
             if(currentDate > findUser.otpTime) throw new ClientError("OTP has been expired", 400)
              if(profileData.otp !== findUser.otp)throw new ClientError("Invalid OTP", 400)
                await userModel.update( { is_Verified: true }, { where: { email: profileData.email } });

 return res.status(200).json({ message: "User verified successfully", status: 200 });
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async RESEND_OTP(req, res){
        try {
            let profileData = req.body
            await resendOtpValidator.validateAsync(profileData)
             let findUser = await userModel.findOne({ where: { email: profileData.email }});
                if(!findUser){throw new ClientError("User not found", 404)}
                  const { otp, otpTime } = await otpGenerator();
    await emailService(profileData.email, otp);
    await userModel.update({ otp, otpTime }, { where: { email: profileData.email } })
     return res.status(200).json({ message: "OTP resent successfully", status: 200 });
            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async FORGOT_PASSWORD(req, res){
        try {
            let profileData = req.body
            await forgotPasswordValidator.validateAsync(profileData)
              let findUser = await userModel.findOne({ where: { email: profileData.email }});
                if(!findUser){throw new ClientError("User not found", 404)}
                 if (!findUser.is_Verified) throw new ClientError("User is not verified", 400)
                        const { otp, otpTime } = await otpGenerator();
                    await emailService(profileData.email, otp);
                     await userModel.update( { resetOtp: otp, resetOtpTime: otpTime },{where: { email: profileData.email }});
                     
         return res.status(200).json({ message: "Reset OTP sent", status: 200 });
            
        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async RESET_PASSWORD(req, res){
        try {
            let profileData = req.body
            
             let findUser = await userModel.findOne({ where: { email: profileData.email }});
                if(!findUser){throw new ClientError("User not found", 404)}
             if (!findUser.resetOtp || !findUser.resetOtpTime) throw new ClientError("Reset OTP not requested", 400)
                 const expires = new Date(findUser.resetOtpTime).getTime();
                  if (Date.now() > expires)  throw new ClientError("OTP expired", 400)
                  if (String(profileData.otp) !== String(findUser.resetOtp)) {
  throw new ClientError("Invalid OTP", 400);
}
                           const secondHashed = await hash(profileData.newPassword, 10);
                        await userModel.update(  { password: secondHashed, resetOtp: null, resetOtpTime: null },{where: {  email: profileData.email }})
                         return res.status(200).json({ message: "Password updated", status: 200 });


        } catch (err) {
            return globalError(err, res)
            
        }
    },
    async LOGIN(req, res){
        try {
            let profileData = req.body 
            await loginValidator.validateAsync(profileData)
            
             let findUser = await userModel.findOne({ where: { email: profileData.email }});
                if(!findUser){throw new ClientError("User not found, Invalid email or password", 404)}
                  if (!findUser.is_Verified) throw new ClientError("User is not verified", 400)
                     const comparsion = await compare(profileData.password, findUser.password);
                    if (!comparsion)  throw new ClientError("Invalid email or password", 400)
                        let accessToken = await jwtService.createAccsessToken({sub: findUser.id, role: findUser.role})
let refreshToken = await jwtService.createRefreshToken({sub: findUser.id, role: findUser.role})
  await userModel.update( { refresh_token: refreshToken }, { where: { email: profileData.email } }
);
 res.cookie("refresh_token", refreshToken,{
      maxAge: 90 * 24 * 60 * 60 * 1000,
      httpOnly: true
    })

     return res.status(200).json({
      message: "Login successful",
      status: 200,
      accessToken
    });

        } catch (err) {
            return globalError(err, res)
            
        }
    },
   async REFRESH(req, res) {
  try {
     const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) { throw new ClientError("Forbidden request", 403)}

    const findUser = await userModel.findOne({where: { refresh_token: refreshToken }});

    if (!findUser) { throw new ClientError("Invalid refresh token", 403); }

    const accessToken = jwtService.createAccsessToken({  sub: findUser.id});

    return res.status(200).json({ message: "accessToken successfully generated",status: 200, accessToken });

  } catch (err) {
    return globalError(err, res);
  }
}
}