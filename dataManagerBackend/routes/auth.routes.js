const express = require("express");
const router = express.Router();
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt =require('jsonwebtoken');

router.post("/register", async (req, res) => {
  try {
    console.log(req)
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashPwd = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashPwd });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});

router.post("/login",async (req,res)=>{
  try{
    const{ email,password}=req.body;

    const user= await User.findOne({email});
    if(!user){
      return res.status(404).json({message:"User not found"});
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      "mySecretKey", // replace with environment variable later
      { expiresIn: "1h" }
    );


    res.status(200).json({
      message:"Login Successfull",
      token:token
    })
  }
  catch(err){
   console.log(err);
   res.status(500).json({message:'Internal server error'})
  }
})

module.exports=router;