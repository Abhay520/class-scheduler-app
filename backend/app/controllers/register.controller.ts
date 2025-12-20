import { User } from "../models/user.model.ts"
import { Request, Response, NextFunction} from "express";

class RegisterController {
 
  constructor() {}

  //Logging in through webview
  register = async(req: Request, res: Response) => {
    const userName = req.body.userName
    const password = req.body.password
    const user = await User.exists({userName : userName}).exec();
    if(user)return res.status(401).json({"data" : "username not available"})
    let newUser = new User({userName : userName, password : password})
    await newUser.save().catch(err => console.log(err))
    return res.status(200).json({"data" : "register successful"})
  }
}

export default RegisterController
