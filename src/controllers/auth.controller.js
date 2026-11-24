const userModel = require("../models/user.model")

/**
 * @name registerUserController
 * @description Register a new user, expects username, email and password in the request body
 * @access Public
 */
async function registerUserController (req, res){

  const{username, email, password} = req.body

  if (!username || !email || !password){
    return res.status(400).json({
      message: "Please provide username, email, password"
    })
  }

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{username},{email}]
  })

  if (isUserAlreadyExists){
    /**
     * @name isUserAlreadyExists
     * @description isUserNameAlreadyExists == username
     */
    return res.status(400).json({
      message : "Account already exists with this username or email address"
    })
  }

  const hash = await bcrypt.hash(password, 10)
  const user = await userModel.create({
    username,
    email,
    password : hash,
  })

}

module.exports = {
  registerUserController
}