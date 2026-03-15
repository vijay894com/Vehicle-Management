const express = require('express');
const Driver = require('../models/driver.model');
const Router = express.Router();

const auth = require('../middleware/auth');

Router.post("/",auth,async (req,res)=>{
try{
  const { name, licenseNo, contact, vehicleAssigned}=req.body;
  const existing = await Driver.findOne({licenseNo});
  if(existing) return res.status(400).json({message:"Driver already exists"});

  const newDriver = new Driver({name,licenseNo,contact,vehicleAssigned});
  await newDriver.save();

  return res.status(201).json({message:'Driver added',driver:newDriver})
}
catch(err){
    res.status(500).json({message:'server error'})
}
});

Router.get('/',auth,(async (req,res)=>{
    try{
      const drivers = await Driver.find().populate('vehicleAssigned');
      res.status(200).json(drivers);
    }
    catch(err)
    {
     res.status(500).json('Server not found')
    }
}))

module.exports=Router