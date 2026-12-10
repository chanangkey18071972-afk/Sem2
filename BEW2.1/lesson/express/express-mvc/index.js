const express = require("express")
const route = require("./routes/route")
const app = express()

app.use('/', route)

const port = 3000
app.listen(port, ()=> {
    console.log(`Server started at http://localhost:${port}`)
})