const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const framesRoutes = require("./routes/frameRoutes");
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json()); // bodyParser not needed in modern Express
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

app.use("/api/frames", framesRoutes);
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/script", require("./routes/uploadRoutes"));

app.use("/uploads", express.static("uploads"));

module.exports = app;
