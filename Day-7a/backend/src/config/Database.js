const mongoose = require('mongoose');
const dns = require('dns');

dns.setServers(["1.1.1.1" , "8.8.8.8"]);

function connectToDatabase() {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log('Connected to Database');
        })
        .catch((error) => {
            console.error('Error connecting to Database:', error);
        });
}

module.exports = connectToDatabase;