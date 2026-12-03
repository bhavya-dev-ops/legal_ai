const router = require("express").Router();
const rateLimitAndAuthMiddleware = require("../middleware/rateLimitAndAuthMiddleware");
const { analyzeBailCase } = require("../services/bailAnalyzerService");

router.post("/", rateLimitAndAuthMiddleware, async (req, res) => {
  try {
    const { description, custodyStatus, applicantCategory, knownSections } = req.body || {};

    if (!description || typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Incident or FIR description is required.",
      });
    }

    const analysis = await analyzeBailCase({
      description,
      custodyStatus,
      applicantCategory,
      knownSections,
    });

    return res.status(200).json({
      success: true,
      data: analysis,
    });
  } catch (err) {
    console.error("Error in /api/analyze-bail:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to analyze bail eligibility.",
    });
  }
});

module.exports = router;
