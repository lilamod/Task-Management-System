const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true, 
    },
    title: {
      type: String,
      required: true, 
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      required: true, 
    },
    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model("Task", TaskSchema);
