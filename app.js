const express = require("express")
const cors = require("cors")

const app = express()

app.use(express.static("frontend"))

app.listen(3000, ()=>{
    console.log("app listening on localhost 3000")
})

