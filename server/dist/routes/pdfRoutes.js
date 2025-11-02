import express from "express";
import { generatePDF } from "../controllers/pdfController.js";
const router = express.Router();
// GET route to generate PDF based on ID (for direct access)
router.get("/generate/:id", generatePDF);
// POST route as required by the technical specification
router.post("/generate-pdf/:id", generatePDF);
// Legacy POST route for backward compatibility (if needed)
router.post("/generate", async (req, res) => {
    try {
        // This could be used for other PDF generation purposes if needed
        res.status(404).json({ message: "POST /generate not implemented for PDF generation" });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
});
export default router;
