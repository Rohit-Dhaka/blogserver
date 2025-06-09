const express = require('express')
const routes = express.Router()
const authRoutes = require('./authRoutes.js')
const blogRoutes = require('./blogRoutes.js')
const subscriberRoutes = require('./subscriberRoutes.js')

routes.use("/auth" , authRoutes)
routes.use("/blog" , blogRoutes)
routes.use("/subscriber" , subscriberRoutes)


module.exports = routes