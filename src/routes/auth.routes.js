const {Router} = require('express')
const authController = require("../controllers/auth.controller")
const bcrypt = require("bcryptjs")

const authRouter = Router()

/**
 * @route POST/api/auth/register
 * @description register new user
 * @access Public
 */
authRouter.post("/register", authController.registerUserController)

module.exports = authRouter