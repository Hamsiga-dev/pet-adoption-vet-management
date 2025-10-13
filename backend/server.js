import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser'; // Import cookie-parser

import authRoutes from './routes/authRoutes.js';
import adoptionRoutes from './routes/adoptionRoutes.js';
import adoptPetRoutes from "./routes/adoptPetRoutes.js";
import vetPetRoutes from "./routes/vetPetRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import medicalReportRoutes from './routes/medicalReportRoutes.js';


dotenv.config();

const app = express();
app.use(cors({
  origin: 'http://localhost:5173', // or use '*' to allow all origins (not recommended in production)
  credentials: true, // This is important to allow cookies/tokens to be sent
}));
app.use(express.json());
app.use(cookieParser()); // Use cookie-parser middleware

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/adoptions', adoptionRoutes);
app.use("/api/adoptPets", adoptPetRoutes);
app.use("/api/vetPets", vetPetRoutes);
app.use("/api/users", userRoutes);
app.use('/api/medicalReports', medicalReportRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.log(err));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
