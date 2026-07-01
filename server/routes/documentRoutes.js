import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "Document route working",
  });
});

router.post("/upload", (req, res) => {
  res.json({
    message: "Document uploaded successfully",
  });
});

export default router;