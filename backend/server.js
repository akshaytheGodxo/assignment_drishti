// backend/server.js
require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const scanRoutes = require('../backend/routes/scanRoutes'); // <-- Required for complete structure

// Initialize app
connectDB();
const app = express();

// --- MIDDLEWARE ---
app.use(express.json()); // Body parser for JSON data
app.use(cors({ origin: "*" }));

app.post("/test-cors", (req, res) => {
  res.json({ message: "CORS is working!" });
})

// Configure CORS
// app.use(cors({
//   origin: 'http://localhost:5173', // Must match your React frontend port
//   credentials: true,
// }));

// --- ROUTE MOUNTING ---
// Authentication: /api/auth/login, /api/auth/register
app.use('/api/auth', authRoutes); 

// Scanning/IoT: /api/scan/... (Placeholder)
app.use('/api/scan', scanRoutes); 

// Simple Root Route 
app.get('/', (req, res) => {
  res.send('EmotionSense Backend is Operational.');
});

// Generic Error Handler 
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Internal Server Error. Check server logs.');
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));