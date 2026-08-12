const express = require('express');
const noteModel = require('./models/notes.model');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

app.post('/api/notes', async (req, res) => {
    const{ Name, Description } = req.body;

    const newNote = await noteModel.create({
        Name, Description 
    });

    res.status(201).json({
        message: 'Note created successfully',
        newNote
    })
})

app.get('/api/notes', async (req, res) => {
    const notes = await noteModel.find();

    res.status(200).json({
        message: 'Notes fetched successfully',
        notes
    })
})

app.delete('/api/notes/:id', async (req, res) => {
    const id = req.params.id;
    await noteModel.findByIdAndDelete(id);

    res.status(200).json({
        message: 'Note deleted successfully'
    })
})

app.patch('/api/notes/:id', async (req, res) => {
    const id = req.params.id;
    const { Description } = req.body;

    const updatedNote = await noteModel.findByIdAndUpdate(id, { Description });

    res.status(200).json({
        message: 'Note updated successfully',
        updatedNote
    })
})

app.use('*name', (req, res) => {
    res.sendFile(path.join(__dirname, '..', '/public/index.html'));
})


module.exports = app;