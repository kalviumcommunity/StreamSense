const Setting = require("../models/Setting");

// ===============================
// Create Settings
// ===============================

exports.createSettings = async (req, res) => {
    try {

        const { theme, language } = req.body;

        if (!theme || !language) {
            return res.status(400).json({
                success: false,
                message: "Theme and Language are required"
            });
        }

        const setting = await Setting.create(req.body);

        res.status(201).json({
            success: true,
            message: "Settings created successfully",
            data: setting
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};


// ===============================
// Get All Settings
// Search + Sorting + Pagination
// ===============================

exports.getSettings = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 5;

        const keyword = req.query.search
            ? {
                language: {
                    $regex: req.query.search,
                    $options: "i"
                }
            }
            : {};

        const settings = await Setting.find(keyword)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Setting.countDocuments(keyword);

        res.status(200).json({
            success: true,
            total,
            page,
            pages: Math.ceil(total / limit),
            count: settings.length,
            data: settings
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// ===============================
// Get Single Setting
// ===============================

exports.getSingleSetting = async (req, res) => {

    try {

        const setting = await Setting.findById(req.params.id);

        if (!setting) {
            return res.status(404).json({
                success: false,
                message: "Setting not found"
            });
        }

        res.status(200).json({
            success: true,
            data: setting
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// ===============================
// Update Setting
// ===============================

exports.updateSetting = async (req, res) => {

    try {

        const setting = await Setting.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!setting) {

            return res.status(404).json({
                success: false,
                message: "Setting not found"
            });

        }

        res.status(200).json({
            success: true,
            message: "Settings updated successfully",
            data: setting
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// ===============================
// Delete Setting
// ===============================

exports.deleteSetting = async (req, res) => {

    try {

        const setting = await Setting.findById(req.params.id);

        if (!setting) {

            return res.status(404).json({
                success: false,
                message: "Setting not found"
            });

        }

        await setting.deleteOne();

        res.status(200).json({
            success: true,
            message: "Setting deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};