const express = require("express");
const mongoose = require("mongoose");
const venue_route = require("./routes/venue_route")
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use("/venues", venue_route);

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected");
        app.listen(PORT, async () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    })
    .catch((e) => console.log(e));
