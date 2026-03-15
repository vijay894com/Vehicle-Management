const dailyRecord = require('../models/dailyRecord.model');

exports.clientMonthlyReport = async (req,res)=>{
    try{
        const month = Number(req.query.month);
        const year = Number(req.query.year);

        if(!month||!year)
        {
            return res.status(400).json({message:'Month and year are required'});
        }

        const startDate =new Date(year,month-1,1);
        const endDate = new Date(year,month,-1);

        const report = await dailyRecord.aggregate([
            {
                $match:{
                    date:{$gte:startDate,$lt:endDate}
                }
            },
            {
                $group:{
                    _id:"$client",
                    totalDiesel:{$sum:"$dieselSpent"},
                    totalBill:{$sum:"$billAmount"},
                    totalPending:{$sum:"$pendingBill"},
                    totalDays:{$sum:1}
                }
            },
            {
                $lookup:{
                    from:"clients",
                    localField:"_id",
                    foreignField:"_id",
                    as:"client"
                }
            },
            {
              $unwind:"$client"
            }
        ]);
        res.json(report);
    }catch(err){
        res.status(500).json({message:err.message})
    }
}

exports.vehicleDieselReport = async(req,res)=>{
    try{
        const month = Number(req.query.month);
        const year = Number (req.query.year);

        if(!month||!year)
            res.status(400).json({messge:'month and year are required'});

        const startDate = new Date(year,month-1,1);
        const endDate = new Date (year,month,1);

        const report = await dailyRecord.aggregate([
            {
                $match:{
                   date:{$gte:startDate,$lt:endDate}
                }
            },
            {
                $group:{
                    _id:"$vehicle",
                    totalDiesel:{$sum:"$dieselSpent"},
                    workingDays:{$sum:1}
                }
            },
            {
                $lookup:{
                    from:"vehicles",
                    localField:"_id",
                    foreignField:"_id",
                    as:"vehicle"
                }
            },
            {
                $unwind:"$vehicle"
            }
        ]);
        res.json(report)
    }
    catch(err)
    {
        res.status(500).json({error:err.message})
    }
}

exports.deleteDailyRecord = async (req,res)=>{
    try{
        const {id} = req.params;
        const record = await dailyRecord.findById(id);

        if(!record || record.isDeleted){
          return res.status(404).json({
            success:false,
            message:'Daily record not found',
          })
        }

        record.isDeleted = true;
        record.deletedAt = new Date();

        await record.save();

        return res.status(200).json({
            success : true,
            message : 'Daily record deleted successfully'
        });
    } catch (err){
        console.log('Delete Daily Record Error:',err);
        return res.status(500).json({
            success : false,
            message : 'Server error while deleting record'
        })
    }
}