const Blog = require("../models/Blog.js");
const cloudinary = require('../config/cloudinary.js')
const fs = require('fs')

async function addblog(req, res) {
  try {
    const { title, subtitle, description, category ,status } = req.body;

    const resultes = await cloudinary.uploader.upload(req.file.path)
    fs.unlinkSync(req.file.path) 
    
    const newblog = await Blog.create({      
      title,
      subtitle,
      description,
      category,
      status,
      thumbnailUrl:resultes.secure_url
    });

    return res.status(201).json({ msg: "Blog created successfully", newblog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}


async function getblog(req,res){
  try{
    // const blogs = await Blog.find();
     const blogs = await Blog.find().populate('comments.user', 'name email');
    if(!blogs){
      return res.status(404).json({msg:"Blog not founds"})
    }
    return res.status(200).json({msg:"blogs founds successfully" , blogs})

  }
    catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}


async function updateblog(req,res){
  try{

    const { title, subtitle, description, category, status } = req.body;
     const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        title,
        subtitle,
        description,
        category,
        status,
      },
      { new: true }
    );
     if (!updatedBlog) {
      return res.status(404).json({ message: "Blog not found" ,updatedBlog});
    }
   
    return res.status(200).json({msg:"blogs uplades successfully"  ,updatedBlog})

  }
    catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error " });
  }
}

async  function likeblog(req,res){
  try{
    const blog = await Blog.findById(req.params.id)
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    blog.likes += 1;
    await blog.save();
    res.json({ message: "Liked", likes: blog.likes });

  }
   catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal server error " });
  }
}
async function addcomment (req, res) {
  try {
    const { text } = req.body;
    const userId = req.user._id; // from auth middleware (preferred) OR from req.body.user

    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    blog.comments.push({ user: userId, text });
    await blog.save();

    // re-fetch with populated user
    const updatedBlog = await Blog.findById(req.params.id).populate('comments.user', 'name email');

    res.json({
      message: "Comment added",
      comments: updatedBlog.comments,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};



async function getcomments(req, res) {
  try {
    const blogid = req.params.id;

    const blog = await Blog.findById(blogid).populate('comments.user', 'name email profile'); // Optional populate if `user` is ref

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    if (!blog.comments || blog.comments.length === 0) {
      return res.status(200).json({ msg: "No comments yet", comments: [] });
    }

    res.status(200).json({ comments: blog.comments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
  
}






async function removecomments(req, res) {
  try {
    const { blogid, commentid } = req.params;

    const blog = await Blog.findById(blogid);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const originalLength = blog.comments.length;

    
    blog.comments = blog.comments.filter(comment => {
      return comment._id.toString() !== commentid && comment.user;
    });

    if (blog.comments.length === originalLength) {
      return res.status(404).json({ message: "Comment not found" });
    }

    await blog.save();

    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Delete comment error:", error);
    res.status(500).json({ message: "Server error", error });
  }
}


async function searchblog(req, res) {
  const search = req.query.search || '';

  try {
    let blogs;

    if (search.trim() === '') {
      // Return all blogs or return empty array if you don't want to return all
      blogs = await Blog.find(); // or blogs = [];
    } else {
      blogs = await Blog.find({
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ]
      });
    }

    return res.status(200).json({ message: "Blogs found successfully", blogs });
  } catch (error) {
    console.error("Search blog error:", error);
    res.status(500).json({ message: "Server error", error });
  }
}





module.exports = { addblog  ,getblog ,updateblog ,likeblog ,addcomment ,removecomments ,getcomments ,searchblog};
