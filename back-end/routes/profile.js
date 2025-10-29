const express = require("express");
const router = express.Router();
const studdata = require("../models/studdetails");

const multer = require("multer");
const path = require("path");
const profileimg = require("../models/profileimg");

//route for posting personal details
router.post("/studdata/post", async(req,res)=>{
    try{
        const newStudent = new studdata(req.body);
        await newStudent.save();
        return res.status(201).json({
            message: "Student data saved successfully",
        });
    } catch (err){
        console.err("Error in posting the data: ", err);
        return res.status(400).json({message: "Error in posting the data", err});
    }
});

//route for getting personal details
router.get("/:regno", async(req,res)=>{
    try{
        const { regno } = req.params;
        const student = await studdata.findOne({regno: regno});

        if(!student){
            return res.status(404).json({message: "Student not found"});
        }

        return res.status(200).json(student);

    } catch (err){
        console.err("Error in fetching the data: ", err);
        return res.status(400).json({message: "Error in fetching the data ", err})
    }
});

//setup multer storage
const storage = multer.diskStorage({
    destination: function (req,file,cb){
        cb(null, "uploads/")
    },
    filename: function (req,file, cb){
        cb(null, req.body.regno + path.extname(file.originalname));
    }
});

const upload = multer({storage: storage});

router.post("/studdata/postimg", upload.single("studimg"), async(req,res)=>{
    try{
        const {regno} = req.body;

        const newStudent = new profileimg({
            regno,
            studimg: req.file.filename
        });

        const saved = await newStudent.save();

        res.status(200).json({message: "Image uploaded successfully", image: saved});
    } catch(err){
        return res.status(400).json({message: "Error in posting the image"});
    }
});

router.get("/image/:regno", async(req,res)=>{
    try{
        const student = await profileimg.findOne({regno: req.params.regno});

        if(!student){
            return res.status(404).json({message: "Image not found"});
        }

        res.sendFile(path.join(__dirname, "..", "uploads", student.studimg));
    } catch (err){
        return res.status(400).json({message: "Error in fetching data"});
    }
})

module.exports = router;