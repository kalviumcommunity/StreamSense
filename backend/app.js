const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const contentRoutes = require("./routes/contentRoutes");
const viewerSessionRoutes = require("./routes/viewerSessionRoutes");
const engagementRoutes = require("./routes/engagementRoutes");
const retentionRoutes = require("./routes/retentionRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const reportRoutes=require("./routes/reportRoutes");
const settingRoutes=require("./routes/settingRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to StreamSense API"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/viewer-session", viewerSessionRoutes);
app.use("/api/engagement", engagementRoutes);
app.use("/api/retention", retentionRoutes);
app.use("/api/recommendation", recommendationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports",reportRoutes);
app.use("/api/settings",settingRoutes);
module.exports = app;