const Category = require("../models/category.model");

// Create category
exports.createCategory = async (req, res) => {
    const { categoryName, categoryDescription } = req.body;
    if (!categoryName || !categoryDescription) {
        return res.status(400).json({ message: "Please fill all the fields", success: false });
    }
    await Category.create({ categoryName, categoryDescription });
    return res.status(201).json({ message: "Category created successfully", success: true });
}

// Get all categories
exports.getAllCategories = async (req, res) => {
    const categories = await Category.find({}, { categoryName: true, categoryDescription: true });
    if (categories.length === 0) {
        return res.status(404).json({ message: "No categories found", success: false });
    }
    return res.status(200).json({ message: "Categories fetched successfully", success: true, data: categories });
}

// Get category by ID
exports.getCategoryById = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Please provide category ID", success: false });
    }
    const category = await Category.findById(id, { categoryName: true, categoryDescription: true });
    return res.status(200).json({ message: "Category fetched successfully", success: true, data: category });
}
// Update category by ID
exports.updateCategoryById = async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Please provide category ID", success: false });
    }
    const categoryExists = await Category.findById(id);
    if (!categoryExists) {
        return res.status(404).json({ message: "Category not found", success: false });
    }

    const { categoryName, categoryDescription } = req.body;
    if (!categoryName || !categoryDescription) {
        return res.status(400).json({ message: "Please fill all the fields", success: false });
    }

    const category = await Category.findByIdAndUpdate(id, { categoryName, categoryDescription }, { new: true });
    return res.status(200).json({ message: "Category updated successfully", success: true, data: category });
}

// Delete category by ID