const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generateCertificate = (
    name,
    quizTitle,
    percentage
) => {

    const certDir = "certificates";
    if (!fs.existsSync(certDir)) {
        fs.mkdirSync(certDir, { recursive: true });
    }

    const doc = new PDFDocument();
    const fileName =
        `certificate-${Date.now()}.pdf`;

    doc.pipe(
        fs.createWriteStream(
            path.join(certDir, fileName)
        )
    );

    doc.fontSize(30)
       .text("Certificate of Achievement", {
           align: "center"
       });

    doc.moveDown();

    doc.fontSize(20)
       .text(`Awarded to ${name}`, {
           align: "center"
       });

    doc.moveDown();

    doc.text(
        `For successfully completing ${quizTitle}`,
        {
            align: "center"
        }
    );

    doc.moveDown();

    doc.text(
        `Score: ${percentage}%`,
        {
            align: "center"
        }
    );

    doc.end();

    const serverUrl = process.env.SERVER_URL || `http://localhost:${process.env.PORT || 5000}`;
    return `${serverUrl}/certificates/${fileName}`;
};

module.exports = generateCertificate;