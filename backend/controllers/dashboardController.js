const User = require("../models/User");
const Content = require("../models/Content");
const ViewerSession = require("../models/ViewerSession");
const EngagementScore = require("../models/EngagementScore");
const RetentionAnalytics = require("../models/RetentionAnalytics");

exports.getDashboard = async (req, res) => {
    try {

        const totalUsers = await User.countDocuments();

        const totalContent = await Content.countDocuments();

        const totalSessions = await ViewerSession.countDocuments();

        const activeContent = await Content.countDocuments({
            status: "Active"
        });

        // Total Watch Time
        const watchTime = await ViewerSession.aggregate([
            {
                $group: {
                    _id: null,
                    totalWatchTime: {
                        $sum: "$watch_duration"
                    }
                }
            }
        ]);

        // Average Engagement Score
        const engagement = await EngagementScore.aggregate([
            {
                $group: {
                    _id: null,
                    avgEngagement: {
                        $avg: "$score"
                    }
                }
            }
        ]);

        // Average Retention
        const retention = await RetentionAnalytics.aggregate([
            {
                $group: {
                    _id: null,
                    avgRetention: {
                        $avg: "$day_7_retention"
                    },
                    avgChurn: {
                        $avg: "$churn_rate"
                    }
                }
            }
        ]);

        // Device Distribution
        const devices = await ViewerSession.aggregate([
            {
                $group: {
                    _id: "$device",
                    users: {
                        $sum: 1
                    }
                }
            }
        ]);

        // Region Distribution
        const regions = await ViewerSession.aggregate([
            {
                $group: {
                    _id: "$region",
                    users: {
                        $sum: 1
                    }
                }
            }
        ]);

        // Top 5 Content by Watch Time
        const topContent = await ViewerSession.aggregate([
            {
                $group: {
                    _id: "$content",
                    totalWatchTime: {
                        $sum: "$watch_duration"
                    }
                }
            },
            {
                $sort: {
                    totalWatchTime: -1
                }
            },
            {
                $limit: 5
            },
            {
                $lookup: {
                    from: "contents",
                    localField: "_id",
                    foreignField: "_id",
                    as: "content"
                }
            },
            {
                $unwind: "$content"
            }
        ]);

        res.status(200).json({

            success: true,

            dashboard: {

                totalUsers,

                totalContent,

                activeContent,

                totalSessions,

                totalWatchTime:
                    watchTime[0]?.totalWatchTime || 0,

                averageEngagement:
                    engagement[0]?.avgEngagement || 0,

                averageRetention:
                    retention[0]?.avgRetention || 0,

                averageChurn:
                    retention[0]?.avgChurn || 0,

                devices,

                regions,

                topContent

            }

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }
};