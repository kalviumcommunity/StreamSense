const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

exports.generatePDF = (filename, title, data) => {

    if (!data || data.length === 0) {
        throw new Error("No data available to generate PDF.");
    }

    const folder = path.join(
        __dirname,
        "../../data/exports/pdf"
    );

    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
    }

    const filePath = path.join(folder, filename);

    const doc = new PDFDocument({
        size: "A4",
        layout: "landscape",
        margin: 30
    });

    doc.pipe(fs.createWriteStream(filePath));

    // ==========================
    // Report Title
    // ==========================

    doc
        .font("Helvetica-Bold")
        .fontSize(20)
        .text(title, {
            align: "center"
        });

    doc.moveDown(0.5);

    doc
        .font("Helvetica")
        .fontSize(10)
        .text(
            `Generated On : ${new Date().toLocaleString()}`,
            { align: "right" }
        );

    doc.moveDown();

    const headers = Object.keys(data[0]);

    const pageWidth =
        doc.page.width -
        doc.page.margins.left -
        doc.page.margins.right;

    const columnWidth = pageWidth / headers.length;

    let y = doc.y;

    // ==========================
    // Draw Table Header
    // ==========================

    const drawHeader = () => {

        doc
            .rect(
                doc.page.margins.left,
                y,
                pageWidth,
                22
            )
            .fill("#1F4E79");

        doc.fillColor("white");

        headers.forEach((header, index) => {

            doc
                .font("Helvetica-Bold")
                .fontSize(9)
                .text(
                    header,
                    doc.page.margins.left + index * columnWidth + 3,
                    y + 6,
                    {
                        width: columnWidth - 6,
                        align: "center"
                    }
                );

        });

        doc.fillColor("black");

        y += 22;

    };

    drawHeader();

    // ==========================
    // Table Rows
    // ==========================

    data.forEach((row, rowIndex) => {

        if (y > 520) {

            doc.addPage();

            y = 40;

            drawHeader();

        }

        // Alternate row color
        if (rowIndex % 2 === 0) {

            doc
                .rect(
                    doc.page.margins.left,
                    y,
                    pageWidth,
                    20
                )
                .fill("#F5F5F5");

            doc.fillColor("black");

        }

        headers.forEach((header, index) => {

            let value = row[header];

            if (value === null || value === undefined) {
                value = "";
            }

            if (value instanceof Date) {
                value = value.toLocaleDateString();
            }

            value = value.toString();

            // Prevent long ObjectIds from overflowing
            if (value.length > 18) {
                value = value.substring(0, 18) + "...";
            }

            doc
                .font("Helvetica")
                .fontSize(8)
                .text(
                    value,
                    doc.page.margins.left + index * columnWidth + 3,
                    y + 5,
                    {
                        width: columnWidth - 6,
                        align: "center"
                    }
                );

        });

        // Row border
        doc
            .moveTo(doc.page.margins.left, y + 20)
            .lineTo(
                doc.page.margins.left + pageWidth,
                y + 20
            )
            .strokeColor("#DDDDDD")
            .stroke();

        y += 20;

    });

    doc.end();

    return filePath;

};