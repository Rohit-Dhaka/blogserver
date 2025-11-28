const express = require('express')
const authRoutes = express.Router()
const {signup , login ,getuser ,updateuser } = require('../controllers/authControllers.js')
const { verifytoken } = require('../middleware/verifyToken.js')
const multer = require('multer');
const upload = multer({ dest: 'uploades/' });


authRoutes.post('/signup' , signup)
authRoutes.post('/login' , login)
authRoutes.get('/getuser' , verifytoken ,  getuser)
authRoutes.put('/update/:id' , verifytoken , upload.single('profile') ,  updateuser)

module.exports = authRoutes