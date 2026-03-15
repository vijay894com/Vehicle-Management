const express = require('express');

const User = require('./models/users.model');

const bcrypt = require('bcryptjs');

const router = express.Router();

const jwt = require('jsonwebtoken');

router.post('/register',async(req,res)=>{
 try{
    const  {name,email,password}=req.body;

    const existingUser = await User.findOne({email});
    
    const hashPwd = await  bcrypt.hash(password,10);
    if(existingUser)
    {
      return  res.status(400).json({message:'User already exists'})
    }
    
    
    const newUser= new User({name,email,password:hashPwd});
    await newUser.save();
    res.status(201).json({message:'User saved succesfully'});

 }
 catch(err)
 {
  console.log(err);
  res.status(500).json({message:'server error'})
 }
})


router.post('/login',async(req,res)=>{
    try{
        const  {email,password}=req.body;
console.log('request:',req)
        const user = await User.findOne({email});
        if(!user)
        {
            res.status(400).json({message:'Invalid email or password'});
        }
   console.log('user :',user)
        //compare password
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch)
        {
            return res.status(400).json({message:'Invalid email or password'});
        }

        const token =jwt.sign(
            {id:user._id,email:user.email},
            'mySecretKey2',
            {expiresIn:'1hr'}
        )
 console.log('token',token);
        res.status(200).json({token,message:'login successful}'})

    }
    catch(err)
    {
      res.status(500).json({message:'Server  not responding'});
    }
})

module.exports=router;