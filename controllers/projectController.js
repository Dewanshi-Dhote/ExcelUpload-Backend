const Project = require("../models/projectModel");
const mongoose = require("mongoose");
// Create new project with blocks
exports.createProject = async (req, res) => {
  try {
    const { project, blocks } = req.body;

    if (!project?.project_name) {
      return res.status(400).json({ error: "Project name is required" });
    }

    const validBlocks = blocks
      .filter(b => mongoose.Types.ObjectId.isValid(b.frame_id))
      .map((b, i) => ({
        block_order: i + 1,
        frame_id: b.frame_id,
        config_template: b.config_template,
        script_text: b.script_text || "",
        condition: b.condition || null,
      }));

    const newProject = new Project({
      project_name: project.project_name,
      description: project.description || "",
      blocks: validBlocks,
    });

    await newProject.save();

    res.json({ success: true, project: newProject });
  } catch (err) {
    console.error("Save error:", err);
    res.status(500).json({ error: err.message });
  }
};



// Get all projects
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate("blocks.frame_id");
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
