const express = require('express');

const Router = express.Router();

const Vehicle = require('../models/vehicle.model');

const auth = require('../middleware/auth');

Router.post('/',auth,async(req,res)=>{
try{
  const {vehicleNo,type,capacity}=req.body;
  const existing = await Vehicle.findOne({vehicleNo});
  if(existing) {return res.status(400).json({message:'Vehcile already exists'});}

  const newVehicle = new Vehicle({vehicleNo,type,capacity});
  await newVehicle.save();
 return  res.status(201).json({message:"Vehcile added",Vehicle:newVehicle});
}
catch(err)
{
    console.log(err);
  res.status(500).json({message:'server error'});
}
})

Router.get('/',auth,async(req,res)=>{
    try{
      const Vehicles = await Vehicle.find();
      return res.status(200).json(Vehicles);
    }
    catch(err)
    {
        console.error(err);

        res.status(500).json({message:'Server error'})
    }
})

module.exports = Router;