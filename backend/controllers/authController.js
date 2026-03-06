const bcrypt = require("bcryptjs")
const User = require("../models/userModel")
const generateToken = require("../utils/generateToken")

exports.register = async (req,res) => {

 const {name,email,password} = req.body

 const hashed = await bcrypt.hash(password,10)

 User.createUser(name,email,hashed,(err)=>{
    if(err) return res.status(500).json(err)

    res.json({message:"User Created"})
 })

}