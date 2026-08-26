const app = require('./src/App')
const connectDB = require('./src/config/Database')
require('dotenv').config()

connectDB()



app.listen(3000 , () => {
    console.log("Server is running on port 3000")
})