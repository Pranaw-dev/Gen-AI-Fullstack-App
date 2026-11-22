const express = require("express")

const app = express()

app.use(express.json())       // middleware concept

module.exports = app
