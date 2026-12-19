import jwt from "jsonwebtoken";
import {config} from "../config/config.js";

const generateToken = async({userId,userRole}) =>{
    const accessToken = await jwt.sign({id:userId,role:userRole},config.ACCESS_TOKEN_SECRET,{expiresIn:"15m"})
    const refreshToken = await jwt.sign({id:userId,role:userRole},config.REFRESH_TOKEN_SECRET,{expiresIn:"7d"})

    return {accessToken,refreshToken}
}
const verifyAccessToken = async({token}) =>{
    const data = await jwt.verify(token,config.ACCESS_TOKEN_SECRET)
    //console.log(data)
    return data
}
const verifyRefreshToken = async({token}) =>{
    const data = await jwt.verify(token,config.REFRESH_TOKEN_SECRET)
    return data
}
export {generateToken,verifyAccessToken,verifyRefreshToken}