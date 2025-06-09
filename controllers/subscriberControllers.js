const Subscriber = require('../models/Subscriber.js')

const Blog = require("../models/Blog.js");

async function subscriber(req,res){
      const { email } = req.body;

  try {
    
    const existing = await Subscriber.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Already subscribed!" });
    }

    const subscriber = new Subscriber({ email });
    await subscriber.save();

    res.status(200).json({ message: "Subscribed successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {subscriber}