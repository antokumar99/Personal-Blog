const Post = require("../models/postModel")

exports.createPost = (req,res)=>{

 const {title,content} = req.body
 const userId = req.user.id

 Post.createPost(title,content,userId,(err)=>{
   if(err) return res.status(500).json(err)

   res.json({message:"Post Created"})
 })

}

exports.getPosts = (req,res)=>{
 Post.getAllPosts((err,posts)=>{
   res.json(posts)
 })
}