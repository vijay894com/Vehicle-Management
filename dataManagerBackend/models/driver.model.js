const mongoose=require('mongoose');

const driverSchema = new mongoose.Schema({
    name:{type:String,required:true},
    licenseNo:{type:String},
    contact:{type:String},
    vehicleAssigned:{type:mongoose.Schema.Types.ObjectId ,ref:'Vehicle'}
})

module.exports = mongoose.model('Driver',driverSchema);