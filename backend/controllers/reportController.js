const ViewerSession = require("../models/ViewerSession");
const EngagementScore = require("../models/EngagementScore");
const RetentionAnalytics = require("../models/RetentionAnalytics");
const Recommendation = require("../models/Recommendation");
const Content = require("../models/Content");

const { exportCSV } = require("../utils/csvExporter");
const { generatePDF } = require("../utils/pdfGenerator");

/* ======================================================
        VIEWER SESSION REPORT
====================================================== */

// CSV
exports.exportViewerSessionCSV = async (req, res) => {

    try {

        const sessions = await ViewerSession.find().lean();

        const data = sessions.map(session => ({
            Content_ID: session.content_id,
            Viewer_ID: session.viewer_id,
            Watch_Date: new Date(session.watch_date).toLocaleDateString(),
            Completion_Percentage: session.completion_percentage,
            Watch_Duration_Seconds: session.watch_duration_sec,
            Pause_Count: session.pause_count,
            Rewind_Count: session.rewind_count,
            Fast_Forward_Count: session.fast_forward_count,
            Device: session.device_type,
            Subscription: session.subscription_tier,
            Region: session.region,
            Status: session.session_status
        }));

        const file = exportCSV(
            "viewer_sessions.csv",
            data
        );

        res.status(200).json({
            success: true,
            message: "Viewer Session CSV Generated Successfully",
            file
        });

    }

    catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// PDF

exports.exportViewerSessionPDF = async (req, res) => {

    try {

        const sessions = await ViewerSession.find().lean();

        const data = sessions.map(session => ({
            Content_ID: session.content_id,
            Viewer_ID: session.viewer_id,
            Watch_Date: new Date(session.watch_date).toLocaleDateString(),
            Completion_Percentage: session.completion_percentage,
            Watch_Duration_Seconds: session.watch_duration_sec,
            Pause_Count: session.pause_count,
            Rewind_Count: session.rewind_count,
            Fast_Forward_Count: session.fast_forward_count,
            Device: session.device_type,
            Subscription: session.subscription_tier,
            Region: session.region,
            Status: session.session_status
        }));

        const file = generatePDF(
            "viewer_sessions.pdf",
            "Viewer Session Report",
            data
        );

        res.status(200).json({
            success: true,
            message: "Viewer Session PDF Generated Successfully",
            file
        });

    }

    catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


/* ======================================================
        ENGAGEMENT SCORE REPORT
====================================================== */

// CSV

exports.exportEngagementCSV = async (req, res) => {

    try {

        const scores = await EngagementScore.find().lean();

        const data = scores.map(score => ({

            Content_ID: score.content_id,

            Engagement_Score: score.engagement_score,

            Average_Watch_Time: score.average_watch_time,

            Completion_Rate: score.completion_rate,

            Likes: score.likes,

            Shares: score.shares,

            Comments: score.comments

        }));

        const file = exportCSV(
            "engagement_score.csv",
            data
        );

        res.status(200).json({

            success: true,

            message: "Engagement Score CSV Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// PDF

exports.exportEngagementPDF = async (req, res) => {

    try {

        const scores = await EngagementScore.find().lean();

        const data = scores.map(score => ({

            Content_ID: score.content_id,

            Engagement_Score: score.engagement_score,

            Average_Watch_Time: score.average_watch_time,

            Completion_Rate: score.completion_rate,

            Likes: score.likes,

            Shares: score.shares,

            Comments: score.comments

        }));

        const file = generatePDF(

            "engagement_score.pdf",

            "Engagement Score Report",

            data

        );

        res.status(200).json({

            success: true,

            message: "Engagement Score PDF Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ======================================================
        RETENTION ANALYTICS REPORT
====================================================== */

// CSV

exports.exportRetentionCSV = async (req, res) => {

    try {

        const reports = await RetentionAnalytics.find().lean();

        const data = reports.map(report => ({

            Content_ID: report.content_id,

            Total_Viewers: report.total_viewers,

            Returning_Viewers: report.returning_viewers,

            Retention_Rate: report.retention_rate,

            Churn_Rate: report.churn_rate,

            Average_Session_Time: report.average_session_time,

            Report_Date: report.report_date

                ? new Date(report.report_date).toLocaleDateString()

                : ""

        }));

        const file = exportCSV(
            "retention.csv",
            data
        );

        res.status(200).json({

            success: true,

            message: "Retention Analytics CSV Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// PDF

exports.exportRetentionPDF = async (req, res) => {

    try {

        const reports = await RetentionAnalytics.find().lean();

        const data = reports.map(report => ({

            Content_ID: report.content_id,

            Total_Viewers: report.total_viewers,

            Returning_Viewers: report.returning_viewers,

            Retention_Rate: report.retention_rate,

            Churn_Rate: report.churn_rate,

            Average_Session_Time: report.average_session_time,

            Report_Date: report.report_date

                ? new Date(report.report_date).toLocaleDateString()

                : ""

        }));

        const file = generatePDF(

            "retention.pdf",

            "Retention Analytics Report",

            data

        );

        res.status(200).json({

            success: true,

            message: "Retention Analytics PDF Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};



/* ======================================================
        RECOMMENDATION ENGINE REPORT
====================================================== */

// CSV

exports.exportRecommendationCSV = async (req, res) => {

    try {

        const recommendations = await Recommendation.find().lean();

        const data = recommendations.map(item => ({

            Viewer_ID: item.viewer_id,

            Content_ID: item.content_id,

            Genre: item.genre,

            IMDB_Rating: item.imdb_rating,

            Recommendation_Score: item.recommendation_score,

            Recommendation_Type: item.recommendation_type,

            Generated_Date: item.generated_date

                ? new Date(item.generated_date).toLocaleDateString()

                : ""

        }));

        const file = exportCSV(

            "recommendations.csv",

            data

        );

        res.status(200).json({

            success: true,

            message: "Recommendation CSV Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// PDF

exports.exportRecommendationPDF = async (req, res) => {

    try {

        const recommendations = await Recommendation.find().lean();

        const data = recommendations.map(item => ({

            Viewer_ID: item.viewer_id,

            Content_ID: item.content_id,

            Genre: item.genre,

            IMDB_Rating: item.imdb_rating,

            Recommendation_Score: item.recommendation_score,

            Recommendation_Type: item.recommendation_type,

            Generated_Date: item.generated_date

                ? new Date(item.generated_date).toLocaleDateString()

                : ""

        }));

        const file = generatePDF(

            "recommendations.pdf",

            "Recommendation Engine Report",

            data

        );

        res.status(200).json({

            success: true,

            message: "Recommendation PDF Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ======================================================
        CONTENT PERFORMANCE REPORT
====================================================== */

// CSV

exports.exportContentPerformanceCSV = async (req, res) => {

    try {

        const contents = await Content.find().lean();

        const data = contents.map(content => ({

            Content_ID: content._id,

            Title: content.title,

            Genre: content.genre,

            Total_Views: content.total_views,

            Total_Watch_Time: content.total_watch_time,

            Completion_Rate: content.completion_rate,

            Engagement_Score: content.engagement_score,

            Average_Rating: content.average_rating,

            Release_Date: content.release_date
                ? new Date(content.release_date).toLocaleDateString()
                : ""

        }));

        const file = exportCSV(
            "content_performance.csv",
            data
        );

        res.status(200).json({

            success: true,

            message: "Content Performance CSV Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// PDF

exports.exportContentPerformancePDF = async (req, res) => {

    try {

        const contents = await Content.find().lean();

        const data = contents.map(content => ({

            Content_ID: content._id,

            Title: content.title,

            Genre: content.genre,

            Total_Views: content.total_views,

            Total_Watch_Time: content.total_watch_time,

            Completion_Rate: content.completion_rate,

            Engagement_Score: content.engagement_score,

            Average_Rating: content.average_rating,

            Release_Date: content.release_date
                ? new Date(content.release_date).toLocaleDateString()
                : ""

        }));

        const file = generatePDF(

            "content_performance.pdf",

            "Content Performance Report",

            data

        );

        res.status(200).json({

            success: true,

            message: "Content Performance PDF Generated Successfully",

            file

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};