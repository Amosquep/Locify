import express from 'express';
// Importamos el controlador desde la ruta correcta
import { googleLogin } from '../controllers/auth.controller.js';

const router = express.Router();
router.post('/google', googleLogin);

export default router;