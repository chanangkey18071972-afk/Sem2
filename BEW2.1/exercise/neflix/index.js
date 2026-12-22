const express = require('express')
const mongoose = require('mongoose')

const showRoutes = require("./routes/shows_routes")

const app = express()
const PORT = 3000

app.use("/shows", showRoutes)

mongoose 
    .connect("mongodb+srv://hwateckalvin26c_db_user:GuTc665MqEjP7SEg@b19-alvin.cmrofd6.mongodb.net/netflix")
    .then(() => {
        console.log("MongoDB Connected")
        app.listen(PORT, () => console.log(`Server is listening at http://localhost:${PORT}`))
    })
    .catch((e) => console.log(e))   