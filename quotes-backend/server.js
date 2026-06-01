require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const quoteRoutes = require("./routes/quoteRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => {
  console.error(err);
  process.exit(1);
});

//middleware
app.use(cors());
app.use(express.json());

//routes
app.use("/api/auth", authRoutes);
app.use("/api/quotes", quoteRoutes);

//test route
app.get("/", (req, res) => {
    res.send("Backend is running");
});

//error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Something went wrong" });
});

//start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});