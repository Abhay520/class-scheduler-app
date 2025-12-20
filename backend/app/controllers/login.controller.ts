import { User } from "../models/user.model.ts"
import { Request, Response, NextFunction} from "express";
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'

class LoginController {
 
  constructor() {}

  //Logging in through webview
  login = async(req: Request, res: Response, next : NextFunction) => {
    const userName = req.body.userName
    const password = req.body.password
    const user = await User.exists({userName : userName}).exec();
    if(!user) return res.status(401)
    await User.findOne({userName : userName}).then(user => {
        if(user && user.password){
            if(password == user.password){
                //req.session.userId = user._id.toString();
                return res.status(200).json({"data" : "login successful"})
            }
            else{
                return res.status(401).json({"data" : "login unsuccessful"})
            }
        }
    }).catch(err => console.log(err))
  }

//Logging in to get api key
  loginApi = async(req : Request, res : Response) => {
        const userName = req.body.userName
        const password = req.body.password
        const user = await User.exists({userName : userName}).exec();
        if(!user){
            return res.status(401).redirect('/zoom-app/login');
        }
        await User.findOne({userName : userName}).then(user => {
            if(user && user.password){
                if(bcrypt.compareSync(password, user.password)){
                    const token = jwt.sign({ id: user._id, username: userName }, 
                        process.env.JWT_SECRET_KEY!, { expiresIn: '1h' });
                    return res.status(200).json({"token" : token});
                }
                else{
                    return res.status(401).redirect('/zoom-app/login');
                }
            }   
        }).catch(err => console.log(err))
    }
}

export default LoginController
