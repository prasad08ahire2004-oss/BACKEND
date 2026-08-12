const noteModel = require('./modules/notes.model')
const express = require("express")


const app = express();
app.use(express.json())

/* 
    POST METHOD API
*/

app.post("/notes" , async (req,res) => {

    const{tittle,description} = req.body

    const note = await noteModel.create({
        tittle,description
    })

    res.status(201).json({
        message:"Note created succesfully",
        note
    })
})

/*
    GET METHOD API
*/

app.get('/notes', async (req,res) => {
    const note = await noteModel.find()

    res.status(200).json({
        message:"Notes fetched succesfully",
        note
    })
})



module.exports = app;