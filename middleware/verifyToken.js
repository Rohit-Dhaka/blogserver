const User = require('../models/User.js')
const dotenv = require('dotenv')
dotenv.config()
const jwt = require('jsonwebtoken')



const verifytoken = async function (req,res,next){
    try{
        const token = req.headers.authorization.split(' ')[1];        
        if(!token){
            return res.status(404).json({msg:"token not found"})
        }                        
        const decoded =  jwt.verify(token , process.env.SECRET_KEY)                        
        const user = await User.findById(decoded._id)
        req.user = user;                        
        next()        
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}

module.exports = {verifytoken}