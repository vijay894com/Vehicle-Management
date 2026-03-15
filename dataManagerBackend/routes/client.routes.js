const express = require('express');

const router = express.Router();

const client = require('../models/client.model');

const auth = require('../middleware/auth');

router.post('/',auth,( async (req,res)=>{
 try{
    const { name, contact, address } = req.body;

    const newClient = new client({name,contact,address});
    await newClient.save();
    return res.status(201).json({message:'Client added succesfully',client:newClient})
 }
 catch(err)
 {
  return res.status(500).json({message:'Server error'})
 }
}))


router.get('/',auth,async(req,res)=>{
try{
  const clients = await client.find();
  res.status(200).json(clients);
}
catch(err)
{
    return res.status(500).json({message:'server error'});
}
})

router.put('/',async(req,res)=>{
  const amountPaid = req.body;

  const client = await Client.findById(req.params.id);
  client.pendingAmount -= amountPaid;
  await client.save();

  res.json(client);
})

module.exports=router;