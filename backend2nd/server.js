const express=require('express');
const app = express();
app.use(express.json());

const mongoose =require('mongoose');
const cors = require('cors');

app.use(cors());

const authRoutes = require('./auth.routes');
app.use('/api/auth',authRoutes);

mongoose
   .connect(
    "mongodb+srv://vijay123:jsonlearb@cluster0.cmlgyam.mongodb.net/dataManagerDB?retryWrites=true&w=majority"
   )
   .then(()=>{
    console.log('mongo db connected successfully')
   })
   .catch(err=> console.log(err))


app.get('/',(req,res)=>{
  res.send("Server is running")
})

app.listen(8080,()=>{
    console.log('Server running succesfully on 8080');
})