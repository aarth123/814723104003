require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const notificationRoutes = require("./routes/notificationRoutes");
const vehicleRoutes = require("../vehicle_maintenance_scheduler/routes");
const Log = require("../logging_middleware/logs");
const app = express();
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
  .then(() => {
    console.log("db connected");
    Log("backend", "info", "db", "connected");
  })
  .catch((err) => {
    console.log("db error:", err.message);
    Log("backend", "error", "db", err.message);
  });
app.use("/notifications", notificationRoutes);
app.use("/vehicles", vehicleRoutes);
app.get("/", (req, res) => {
  res.send("API working");
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log("server started on", PORT);
});