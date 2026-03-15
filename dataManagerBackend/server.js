const express = require("express");
const app = express();
app.use(express.json());

const mongoose = require("mongoose");
const auth = require("./middleware/auth");

mongoose
  .connect(
    "mongodb+srv://vijay123:jsonlearb@cluster0.cmlgyam.mongodb.net/dataManagerDB?retryWrites=true&w=majority"
  )
  .then(() => {
    console.log("Mongo db connected successfully");
  })
  .catch((err) => {
    console.log("could not connect to mongodb", err);
  });
const cors = require("cors");

const authRoutes= require("./routes/auth.routes");
const vehicleRoutes = require("./routes/vehicle.routes");
const driverRoutes = require("./routes/driver.routes");
const clientRoutes = require("./routes/client.routes");
const recordRoutes = require("./routes/dailyRecord.routes");
const reportsRoutes = require("./routes/reports.routes");


app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use("/api/auth",authRoutes);
app.use("/api/vehicles",vehicleRoutes);
app.use("/api/drivers",driverRoutes);
app.use("/api/clients",clientRoutes);
app.use("/api/daily-records",recordRoutes);
app.use("/api/reports",reportsRoutes);


app.get("/", (req, res) => {
  res.send("server is running");
});




app.get("/profile", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      message: "Profile fetched successfully",
      user: user
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});



app.listen(8080, () => {
  console.log("server running on port 8080");
});


