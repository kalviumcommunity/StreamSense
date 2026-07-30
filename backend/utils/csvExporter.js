const fs = require("fs");
const path = require("path");

exports.exportCSV = (filename, data) => {

    if (!data || data.length === 0) {
        throw new Error("No data available to export.");
    }

    // CSV Export Folder
    const folder = path.join(
        __dirname,
        "../../data/exports/csv"
    );

    // Create folder if it doesn't exist
    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
    }

    const filePath = path.join(folder, filename);

    // Get column names
    const headers = Object.keys(data[0]);

    // Escape values for CSV
    const escapeCSV = (value) => {

        if (value === null || value === undefined) {
            return "";
        }

        // Format Date
        if (value instanceof Date) {
            return value.toLocaleDateString();
        }

        value = value.toString();

        // Escape quotes
        value = value.replace(/"/g, '""');

        // Wrap values containing commas/newlines in quotes
        if (value.includes(",") || value.includes("\n")) {
            value = `"${value}"`;
        }

        return value;
    };

    const rows = data.map(row =>
        headers.map(header => escapeCSV(row[header])).join(",")
    );

    const csvContent = [
        headers.join(","),
        ...rows
    ].join("\n");

    fs.writeFileSync(filePath, csvContent);

    return filePath;
};