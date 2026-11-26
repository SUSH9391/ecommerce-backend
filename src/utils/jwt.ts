import {env} from "../config/env.js";
import jwt from "jsonwebtoken"; 

 const JWT_SECRET = env.JWT_SECRET;
 const JWT_REFRESH_SECRET = env.JWT_REFRESH_SECRET

 export const generateAccessToken = (userId: string, tokenVersion : number) => {
    return jwt.sign({userId, tokenVersion}, JWT_SECRET,{expiresIn: "15m"});
 }
 export const generateRefreshToken = (userId: string, tokenVersion:number) => {
    return jwt.sign({userId, tokenVersion}, JWT_REFRESH_SECRET,{expiresIn:"7d"});
 }