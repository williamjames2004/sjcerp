const mongoose = require("mongoose");

const loginStructure = new mongoose.Schema({
    regno: {type: String, required: true},
    password: {type: String, required: true},
    plainPassword: {type: String, required: true}
});

module.exports = mongoose.model("login_credentials", loginStructure);