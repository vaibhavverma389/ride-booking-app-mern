const express= require("express");
const app=express();
const cors = require('cors');
const dovenv = require('dotenv');
dovenv.config();


app.use(cors());


app.get('/',(req,res) => {
    res.send('Hello Vaibhav');
});



module.exports= app;