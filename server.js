require("dotenv").config()
const app = require('./src/app');
const mongoose = require('mongoose');

const connectDb = require('./src/config/database');

connectDb();

app.listen(3000, () => {
    console.log('server is running on port 3000');
});