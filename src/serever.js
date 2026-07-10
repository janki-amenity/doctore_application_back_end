const express = require("express")
const cors = require("cors")
require("dotenv").config();

const connectDB = require("./config/db")
const userRoutes = require("./routes/userRoutes")

const app = express()

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Backend is running successfully",
    });
});

app.use("/api/users", userRoutes);

const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log(`Serevr is running on port ${port}`);
})