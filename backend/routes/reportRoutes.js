const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    exportViewerSessionCSV,
    exportViewerSessionPDF,

    exportEngagementCSV,
    exportEngagementPDF,

    exportRetentionCSV,
    exportRetentionPDF,

    exportRecommendationCSV,
    exportRecommendationPDF,

    exportContentPerformanceCSV,
    exportContentPerformancePDF

} = require("../controllers/reportController");

/* ===========================================
   Viewer Session Reports
=========================================== */

router.get(
    "/viewer-sessions/csv",
    protect,
    authorize("Admin", "Analyst"),
    exportViewerSessionCSV
);

router.get(
    "/viewer-sessions/pdf",
    protect,
    authorize("Admin", "Analyst"),
    exportViewerSessionPDF
);

/* ===========================================
   Engagement Score Reports
=========================================== */

router.get(
    "/engagement/csv",
    protect,
    authorize("Admin", "Analyst"),
    exportEngagementCSV
);

router.get(
    "/engagement/pdf",
    protect,
    authorize("Admin", "Analyst"),
    exportEngagementPDF
);

/* ===========================================
   Retention Analytics Reports
=========================================== */

router.get(
    "/retention/csv",
    protect,
    authorize("Admin", "Analyst"),
    exportRetentionCSV
);

router.get(
    "/retention/pdf",
    protect,
    authorize("Admin", "Analyst"),
    exportRetentionPDF
);

/* ===========================================
   Recommendation Reports
=========================================== */

router.get(
    "/recommendations/csv",
    protect,
    authorize("Admin", "Analyst"),
    exportRecommendationCSV
);

router.get(
    "/recommendations/pdf",
    protect,
    authorize("Admin", "Analyst"),
    exportRecommendationPDF
);

/* ===========================================
   Content Performance Reports
=========================================== */

router.get(
    "/content-performance/csv",
    protect,
    authorize("Admin", "Analyst"),
    exportContentPerformanceCSV
);

router.get(
    "/content-performance/pdf",
    protect,
    authorize("Admin", "Analyst"),
    exportContentPerformancePDF
);

module.exports = router;