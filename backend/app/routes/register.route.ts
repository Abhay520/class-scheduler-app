import express from 'express'
import RegisterController from '../controllers/register.controller.ts';
import { loginOrRegisterMiddleware } from '../middleware/loginOrRegister.middleware.ts';

const router = express.Router()

let registerController = new RegisterController()

router.post('/', loginOrRegisterMiddleware, registerController.register)

export default router