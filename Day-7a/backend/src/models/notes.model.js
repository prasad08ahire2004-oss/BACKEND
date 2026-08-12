const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    Name:String,
    Description:String,
})

const noteModel = mongoose.model('notes', noteSchema);

module.exports = noteModel;
