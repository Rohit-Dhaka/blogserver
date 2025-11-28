const User = require("../models/User.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const cloudinary = require('../config/cloudinary.js')
dotenv.config();

async function signup(req, res) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(404).json({ message: "All filed are required" });
    }
    const isExists = await User.findOne({ email });
    if (isExists) {
      return res.status(403).json({ message: "User already existes" });
    }


    const isAdminExists = await User.findOne({ role: "admin" });
    if (role === "admin" && isAdminExists) {
      return res.status(400).json({ message: "Admin already exists" });
    }


    
    const newuser = await User.create({name , email , password , role })
    return res.status(201).json({ message: "Signup successful!" });
  } catch (error) {
    console.log(error)
    return res.status(500).json({ error: "Internal server error  " });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(404).json({ message: "all filed are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(403).json({ message: "Email invalid" });
    }
    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword) {
      return res.status(402).json({ message: "Password not match" });
    }
    const token = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        role:user.role
      },
      process.env.SECRET_KEY,
      { expiresIn: "5d" }
    );
    return res.status(200).json({ message: "User login sucessfully", token });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error " });
  }
}



// Update user profile
async function updateuser(req, res) {
  try {
    const userId = req.params.id;
    const { name, email } = req.body;

    // Upload image to Cloudinary if file exists
    let profileImageUrl = undefined;
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      profileImageUrl = result.secure_url;
    }

    // Build update object dynamically
    const updateFields = {};
    if (name) updateFields.name = name;
    if (email) updateFields.email = email;
    if (profileImageUrl) updateFields.profile = profileImageUrl;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    // res.status(200).json({ message: 'User updated successfully',});
    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    console.error('Update User Error:', error);
    res.status(500).json({ error: 'Internal server error ' });
  }
}


async function getuser (req,res){
  try{
    const userId = req.user._id
    const user = await User.findById(userId)
    if(!user){
      return res.status(400).json({msg:"User not founds"})
    }
    return res.status(200).json({msg:"User found successfully" ,user })

  }
  catch(error){
    return res.status(500).json({error:"Internal server error "})
  }
}
module.exports = { signup, login , getuser  ,updateuser };
