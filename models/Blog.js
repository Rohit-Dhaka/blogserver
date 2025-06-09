const mongoose = require("mongoose");



const commentSchema = new mongoose.Schema({
  
  user:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});


const blogSchema = new mongoose.Schema(
  {
    thumbnailUrl: {
      type: String,
      default:
        "https://tse4.mm.bing.net/th?id=OIP.lS359oPxVDHssTJS0Z45jwHaE7&pid=Api&P=0&h=180",
    },
    title: {
      type: String,
      required: true,
    },
    subtitle: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Lifestyle", "Startup", "Technology", "Finance"],
      required: true,
      // Startup

      // Technology
      // Startup
      // Lifestyle
      // Finance
    },
    status: {
      type: String,
      enum: ["draft", "public"],
      default: "draft",
    },
     likes: { type: Number, default: 0 },
  comments: [commentSchema],
  },
  { timestamps: true }
);

const Blog = mongoose.model("Blog", blogSchema);
module.exports = Blog;
