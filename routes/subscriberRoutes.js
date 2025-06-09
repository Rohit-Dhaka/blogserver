const express = require('express')
const {subscriber} = require('../controllers/subscriberControllers')
const subscriberRoutes = express.Router()



subscriberRoutes.post("/subscriberblog" , subscriber)

module.exports = subscriberRoutes