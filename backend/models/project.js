const mongoose = require("mongoose");

const ProjectSchema= new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true,
    },
   name :{
    type: String,
    require: true 
   }, 
   description: {
    type: String
  },
    isDeleted: {
        type: Boolean,
        default: false,
        index: true
    }
}, { timestamps: true, versionKey: false })

module.exports = mongoose.model("Project", ProjectSchema);