// backend/routes/scanRoutes.js
const express = require('express');
const router = express.Router();

// Placeholder route for future AI/IoT integration
router.post('/detect-emotion', (req, res) => {
    res.status(200).json({ 
        message: "Scan route is active. AI integration pending.",
        detectedEmotion: "Neutral"
    });
});

module.exports = router;
