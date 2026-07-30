const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    createSettings,
    getSettings,
    getSingleSetting,
    updateSetting,
    deleteSetting
} = require("../controllers/settingController");

// Create
router.post(
    "/",
    protect,
    authorize("Admin"),
    createSettings
);

// Get All
router.get(
    "/",
    protect,
    authorize("Admin", "Analyst"),
    getSettings
);

// Get Single
router.get(
    "/:id",
    protect,
    authorize("Admin", "Analyst"),
    getSingleSetting
);

// Update
router.put(
    "/:id",
    protect,
    authorize("Admin"),
    updateSetting
);

// Delete
router.delete(
    "/:id",
    protect,
    authorize("Admin"),
    deleteSetting
);

module.exports = router;