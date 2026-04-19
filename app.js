const express = require("express")
const cors = require("cors")

const app = express()

app.use(express.static("frontend"))
app.use(express.urlencoded({ extended: true }));

app.get("/enviar",(req, res)=>{

    const informacion = [{
        id: 1,
        nombre: "eric",
    }]

    console.log("Information has been sent")

    res.json({
        Mensaje: "Informacion enviada",
        Informacion: informacion
    })
})

app.post("/crear", (req, res) =>{
    const dato = req.body

    if(!dato || Object.keys(dato).length === 0){
        return res.status(400).json({Error: "No enviaste dato"})
    }
    
    res.json({
        Respuesta : "Dato enviado al servidor",
        Dato : dato
    })
    console.log(dato)
})

app.listen(4000, ()=>{
    console.log("app listening on localhost 4000")
})

