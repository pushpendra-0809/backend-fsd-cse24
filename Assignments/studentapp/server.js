const express = require('express');
const mongoose = require('mongoose');
const app = express();
//read html file
app.use(express.urlencoded({ extended: true }));
//connect to mongodb 
mongoose.connect("mongodb://localhost:27017/studentDB")
.then(() => {console.log("Connected to MongoDB")})
.catch((err) => {console.log(err)});
//create schema
const studentSchema = new mongoose.Schema({
name: String,
email: String,
rollno: Number,
branch: String
});
//create model
const Student = mongoose.model("Student", studentSchema);
const path = require("path");
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});
//store data in mongodb
app.post("/addstudent", async (req, res) => {
    const student = new Student({
        name: req.body.name,
        email: req.body.email,
        rollno: req.body.rollno,
        branch: req.body.branch
    });
    try {
        await student.save();
        console.log("Student added successfully");
        res.send("Student added successfully");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error adding student");
    }
});
//start server
app.listen(3000, () => {
    console.log("Server started on port 3000");
});
