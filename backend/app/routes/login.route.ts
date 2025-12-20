import express from 'express'
import LoginController from '../controllers/login.controller.ts';
import { loginOrRegisterMiddleware } from '../middleware/loginOrRegister.middleware.ts';

const router = express.Router()

let loginController = new LoginController()

router.post('/', loginOrRegisterMiddleware, loginController.login)

export default router