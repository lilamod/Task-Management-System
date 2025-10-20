const Project = require("../models/project");

const createProject = async (req, res, next) => {
    
    const {name, description} = req.body;
    if (!name) {
        return res.status(400).json({ message: "Project Name is required" })
    }

    const duplicateApplication = await Project.findOne({ isDeleted: false, name });
    if (duplicateApplication) {
        return res.status(400).json({ message: "Projectbname and role is already exist" })
    }
    const project = new Project({
        name, description
    });
    await project.save()
        .then(() => {
            return res.status(200).json({ message: 'Project created successfully' });
        })
        .catch((err) => {
            return res.status(400).json({ message: err.message })
        })
}

const updateProject = async (req, res, next) => {
    const ProjectDetails = await Project.findOne({ _id: req.params.id, isDeleted: false });
    if (!ProjectDetails) {
        return res.status(400).json({ message: "Project details does not exist" });
    }
    let update = {};

    if (req.body.name) {
        update.name = req.body.name;
    };
    if (req.body.description) {
        update.description = req.body.description;
    }   

    await Project.findByIdAndUpdate({ _id: req.params.id }, update)
        .then(() => {
            return res.status(200).json({ message: "Project details update successfully" })
        })
        .catch((err) => {
            return res.status(400).json({ message: err.message })
        })
}

const deleteProject = async (req, res, next) => {
    const ProjectDetails = await Project.findById({ _id: req.params.id, isDeleted: false });
    if (!ProjectDetails) {
        return res.status(400).json({ message: "Project details does not exist" });
    }

    await Project.findByIdAndUpdate({ _id: req.params.id }, { isDeleted: true })
        .then(() => {
            return res.status(200).json({ message: "Project details delete successfully" })
        })
        .catch((err) => {
            return res.status(400).json({ message: err.message })
        })
}

const listOfProject = async (req, res, next) => {
    let where = {
        isDeleted: false,
    }

    const count = await Project.countDocuments(where);
    const list = await Project.find(where).sort({ dateOfApplication: -1 });
    if (list.length > 0) {
        return res.status(200).json({ count, list });
    } else {
        return res.status(200).json({ count, list });
    }
}

const getProject = async (req, res, next) => {
    const ProjectDetails = await Project.findById({ _id: req.params.id, isDeleted: false });
    if (!ProjectDetails) {
        return res.status(400).json({ message: "Project details does not exist" });
    }
    return res.status(200).json({ProjectDetails});
}




module.exports = {
    createProject, updateProject, deleteProject, listOfProject, getProject
}



