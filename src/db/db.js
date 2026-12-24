const mongoose = require("mongoose"); 

async function connectDB(){
    await mongoose.connect("mongodb+srv://backend-data:Backend%401234@backend-cluster1.m1imajx.mongodb.net/mydb")

    console.log("Database connected successfully")
}

module.exports = connectDB