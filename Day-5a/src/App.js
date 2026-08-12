const express = require('express')

const app = express()

app.use(express.json())



const notes = []


app.post('/notes', (req,res) => {

    notes.push(req.body)

    res.status(201).json({
        message:"note created succesfully"
    })
})

app.get('/notes', (req,res) => {
    res.status(200).json({
        notes: notes
    })
})

app.delete('/notes/:mama', (req,res) => {
    delete notes[req.params.mama]

    res.status(204).json({
        message:"note deleted succesfully"
    })
})

app.patch('/notes/:index', (req,res) => {
    notes[req.params.index].description = req.body.description
    
    res.status(200).json({
        message:"note updated succesfully"
    })

})

module.exports = app