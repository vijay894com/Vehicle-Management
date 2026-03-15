const express = require('express');

const dailyRecord = require('./dailyRecord.routes');

const router = express.Router();

const reportController = require('../controllers/report.controller');

router.get('/monthly-summary',async (req,res)=>{
    try{
       const {month,year}  = req.query;
       if(!month || !year)
       {
        return res.status(500).json({message:'Month and Year are required'});
       }
       const startDate =new Date()
    }
    catch(err){
        return res.status(500).json({message:"Server not responding"});
    }
})

router.get('/filter', async (req, res) => {
    const { month, year, client, driver, vehicle } = req.query;
  
    const query = {};
  
    if (client) query.client = client;
    if (driver) query.driver = driver;
    if (vehicle) query.vehicle = vehicle;
  
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0);
  
      query.date = { $gte: start, $lte: end };
    }
  
    const records = await dailyRecord.find(query)
      .populate('vehicle driver client');
  
    res.json(records);
  });

router.get('/vehicle-diesel',reportController.vehicleDieselReport);  

router.get('/client-monthly',reportController.clientMonthlyReport);
module.exports=router;
  
