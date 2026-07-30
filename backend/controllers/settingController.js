const Setting = require("../models/Setting");

// Create Settings
exports.createSettings = async (req, res) => {
    try {
        const settings = await Setting.create(req.body);

        res.status(201).json({
            success: true,
            data: settings
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// Get All Settings
exports.getSettings = async (req, res) => {
    try {
        const settings = await Setting.find();

        res.json({
            success: true,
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

// Get One Setting
exports.getSingleSetting = async (req, res) => {
    try {
        const setting = await Setting.findById(req.params.id);

        if (!setting) {
            return res.status(404).json({
                success: false,
                message: "Setting not found"
            });
        }

        res.json({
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

// Update Setting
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

        res.json({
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

// Delete Setting
exports.deleteSetting = async (req, res) => {
    try {
        const setting = await Setting.findByIdAndDelete(req.params.id);

        if (!setting) {
            return res.status(404).json({
                success: false,
                message: "Setting not found"
            });
        }

        res.json({
            success: true,
            message: "Setting Deleted"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};