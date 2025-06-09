const mongoose = require('mongoose')
const bcrypt = require('bcrypt')



const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    profile:{
        type:String,
        default:'https://tse4.mm.bing.net/th?id=OIP.iGXXTQ2_jBkxPfeH-_jRJQHaHa&pid=Api&P=0&h=180'
    }
})

userSchema.pre('save' , async function(next) {
    if(!this.isModified('password')){
        return next();
    }
    const saltRound = 10
    const hashedPassword = await bcrypt.hash(this.password , saltRound)
    this.password = hashedPassword
    next();
})

const User = mongoose.model('User' , userSchema)
module.exports = User