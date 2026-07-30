const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema({

    companyName: {
        type: String,
        required: true
    },

    defaultLanguage: {
        type: String,
        default: "English"
    },

    theme: {
        type: String,
        enum: ["Light", "Dark"],
        default: "Light"
    },

    notificationEmail: {
        type: Boolean,
        default: true
    },

    notificationSMS: {
        type: Boolean,
        default: false
    },

    autoRefresh: {
        type: Number,
        default: 30
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

},
{
    timestamps: true
});

module.exports = mongoose.model("Setting", settingSchema);