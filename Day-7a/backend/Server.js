require('dotenv').config();
const app = require('./src/App');
const connectToDatabase = require('./src/config/Database');

connectToDatabase();

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});