
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to EventNest API!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`EventNest server running on port ${PORT}`);
});

