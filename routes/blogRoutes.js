const express = require('express')
const blogRoutes = express.Router()
const {addblog ,getblog ,updateblog ,likeblog ,addcomment ,removecomments ,getcomments ,searchblog} = require('../controllers/blogControllers.js')

const { verifytoken } = require('../middleware/verifyToken.js')
const verifyRole = require('../middleware/verifyRole.js')
const multer = require('multer')
const upload = multer({dest:'uploades/'})

// blogRoutes.post("/addblog" ,  verifytoken  , verifyRole('admin'),  upload.single('image') , addblog )
blogRoutes.post("/addblog" ,  upload.single('image')  ,addblog )
// blogRoutes.get("/allblogs" , verifytoken, getblog )
blogRoutes.get("/allblogs" , getblog )

blogRoutes.put("/updateblogs/:id" , updateblog )
blogRoutes.put("/like/:id" , likeblog )
blogRoutes.post("/comment/:id" , verifytoken, addcomment )
blogRoutes.get("/getcomentblog/:id" , getcomments )
blogRoutes.delete("/:blogid/comment/:commentid" ,  verifytoken, removecomments )
blogRoutes.get("/searchblog" ,  searchblog )
// blogRoutes.post("/addblog" ,   addblog )



module.exports = blogRoutes