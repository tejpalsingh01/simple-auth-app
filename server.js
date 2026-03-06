import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import authRoutes from './routes/authReg.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(bodyParser.json());

// Serve static files from 'public' folder
app.use(express.static( 'public'));

// Connect to MongoDB
mongoose.connect("mongodb+srv://tejpalsingh55551:V2EYL1DkaKpSY614@cluster0.puyk2.mongodb.net/", { dbName: "tejpalDb" }) 
  .then(() => console.log("✅ MongoDB Connected..!"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// Routes
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
