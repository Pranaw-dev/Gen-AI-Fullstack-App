const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
// middleware concept
app.use(express.json())
app.use(cookieParser())
// for accessing cors middleware
app.use(cors({
  origin : "http://localhost:5173",
  credentials: true     // so that site can access cookies for data handling.
}))

// Require all the routes here
const authRouter = require("./routes/auth.routes")

// using all the routes here
app.use("/api/auth", authRouter)



module.exports = app
