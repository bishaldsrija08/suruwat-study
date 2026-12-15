const mongoose = require('mongoose');
require('dotenv').config();

exports.connectDB = async ()=>{
    mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(()=>{
        console.log('MongoDB connected successfully');
    })
    .catch((err)=>{
        console.error('MongoDB connection error:', err);
        process.exit(1); // Exit the process with failure
    });
}