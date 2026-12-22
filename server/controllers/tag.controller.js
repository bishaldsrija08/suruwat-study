const Tag = require("../models/tags.model");

// Create tag
exports.createTag = async (req, res) => {
    const { tagName, tagDescription } = req.body;
    if (!tagName || !tagDescription) {
        return res.status(400).json({ message: "Please fill all the fields", success: false });
    }
    await Tag.create({ tagName, tagDescription });
    return res.status(201).json({ message: "Tag created successfully", success: true });
}

// Get all tags
exports.getAllTags = async (req, res) => {
    const tags = await Tag.find({}, { tagName: true, tagDescription: true });
    if (tags.length === 0) {
        return res.status(404).json({ message: "No tags found", success: false });
    }
    return res.status(200).json({ message: "Tags fetched successfully", success: true, data: tags });
}

// Get tag by ID
exports.getTagById = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Please provide tag ID", success: false });
    }
    const tag = await Tag.findById(id, { tagName: true, tagDescription: true });
    return res.status(200).json({ message: "Tag fetched successfully", success: true, data: tag });
}
// Update tag by ID
exports.updateTagById = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Please provide tag ID", success: false });
    }
    const tagExists = await Tag.findById(id);
    if (!tagExists) {
        return res.status(404).json({ message: "Tag not found", success: false });
    }

    const { tagName, tagDescription } = req.body;
    if (!tagName || !tagDescription) {
        return res.status(400).json({ message: "Please fill all the fields", success: false });
    }

    const tag = await Tag.findByIdAndUpdate(id, { tagName, tagDescription }, { new: true });
    return res.status(200).json({ message: "Tag updated successfully", success: true, data: tag });
}
// Delete tag by ID