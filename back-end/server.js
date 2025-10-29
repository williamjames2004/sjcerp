require("dotenv").config()
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.DATABASE_URL);
const db = mongoose.connection;
db.on("error", (error)=> console.error(error));
db.once("open", ()=>console.log("Database connected"));

const login = require("./routes/login");
app.use("/StudERP", login);
const studdata = require("./routes/profile");
app.use("/StudERP/profile", studdata);

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=> console.log(`Server running on the port ${PORT}`));