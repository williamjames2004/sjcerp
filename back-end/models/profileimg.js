const mongoose = require("mongoose");

const profileimg = new mongoose.Schema({
    regno: {type: String, required: true},
    studimg: {type: String}
});

module.exports = mongoose.model("profileimage", profileimg);