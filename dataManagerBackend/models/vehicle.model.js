const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    vehicleNo:{type:String,required:true,unique:true},
    type:{type:String},
    capacity:{type:String}
})

module.exports = mongoose.model('Vehicle',vehicleSchema);