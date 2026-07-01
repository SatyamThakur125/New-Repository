const fs = require("fs");

const pdfParse = require("pdf-parse");

const {
  generateResponse,
} = require("../services/aiService");

exports.uploadDocument = async (
  req,
  res
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const dataBuffer = fs.readFileSync(
      req.file.path
    );

    const pdfData = await pdfParse(
      dataBuffer
    );

    const extractedText = pdfData.text;

    const prompt = `
    Summarize this document in simple professional points:

    ${extractedText}
    `;

    const summary =
      await generateResponse(prompt);

    res.status(200).json({
      filename: req.file.filename,
      summary,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};