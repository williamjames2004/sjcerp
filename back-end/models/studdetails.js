const mongoose = require("mongoose");

const studstructure = new mongoose.Schema({
    regno: {type: String, required: true},
    studname: {type: String, required: true},
    studadhar: {type: Number, required: true},
    studdob: {type: String, required: true},
    studemail: {type: String, required: true},
    studmobile: {type: Number, required: true},
    studparentmobile: {type: Number, required: true},
    studgender: {type: String, required: true},
    studfathname: {type: String, required: true},
    studnationality: {type: String, required: true},
    studreligion: {type: String, required: true},
    studischatholic: {type: Number, required: true},
    studisdalit: {type: Number, required: true},
    studcommunity: {type: String, required: true},
    studcaste: {type: String, required: true},
    studishandicapped: {type: Number, required: true},
    studhandicapinfo: {type: String, required: true},
    studstate: {type: String, required: true}
});

module.exports = mongoose.model("studdetails", studstructure);