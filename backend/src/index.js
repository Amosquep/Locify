import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authroutes.js'; // Ajusta según el nombre real del archivo

dotenv.config();
const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));