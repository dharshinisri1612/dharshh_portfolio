
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config({
    path: "./backend/.env"
});

const projectRoutes = require("./routes/projectRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Contact API


// Home API
app.get("/", (req, res) => {
    res.send("My Portfolio Backend is Running!");
});

// Project APIs
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
