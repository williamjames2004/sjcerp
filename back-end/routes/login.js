const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const students = require("../models/login_credentials");

router.post("/login", async(req,res)=> {
    try{
        const {regno,password} = req.body;

        if(!regno || !password){
            return res.status(400).json({message: "Register number and Password are required"});
        }

        const user = await students.findOne({regno});
        if(!user){
            return res.status(404).json({message: "Student not found"});
        }
        if(regno || user.password === password){
            return res.status(201).json({message: "Login success", regno: regno});
        }
        else{
            return res.status(400).json({message: "Wrong password"});
        }

    } catch(error){
        console.error(error);
        return res.status(400).json({message: "Error is connection", error});
    }
})
router.post("/signup", async(req,res)=> {
    try{
        const {regno, password} = req.body;
        
        if(!regno || !password){
            return res.status(400).json({message: "Register number and password Required"});
        }

        const existingUser = await students.findOne({regno});
        if(existingUser){
            return res.status(400).json({message: "Register number is already exists", existingUser});
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newStudent = new students({
            regno,
            password: hashedPassword,
            plainPassword: password
        });
        await newStudent.save();

        return res.status(201).json({message: "Data saved successfully"});
    } catch(error){
        console.error(error);
        return res.status(400).json({message: "Error in connection", error});
    }
})

module.exports = router;