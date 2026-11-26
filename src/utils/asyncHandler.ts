//this is the handeler which will reduce the try and catch in the controller

import type {Request, Response, NextFunction} from "express";
type AsyncFunction = (
    req :Request,
    res : Response,
    next : NextFunction
) => Promise<unknown>;

export const asyncHandler = (fn:AsyncFunction) =>{
return (req:Request, res:Response,next:NextFunction) =>{
    Promise.resolve(fn(req,res,next)).catch(next);
}
}
//we use async handler whenever we use async function that recives express req,res next