import { Request, Response, NextFunction} from "express";

export const loginOrRegisterMiddleware = (req : Request, res : Response, next : NextFunction) => {
    if(req.body){
        if (req.body.userName && req.body.password) return next()
    }
    return res.status(401).json({"data" : "missing userName or password"})
};