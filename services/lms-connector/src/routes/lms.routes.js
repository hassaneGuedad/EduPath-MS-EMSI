import express from 'express';
import { syncFromMoodle, syncFromCanvas, getSyncStatus } from '../controllers/lms.controller.js';

const router = express.Router();

// Synchroniser depuis Moodle
router.post('/sync/moodle', syncFromMoodle);

// Synchroniser depuis Canvas
router.post('/sync/canvas', syncFromCanvas);

// Obtenir le statut de synchronisation
router.get('/sync/status/:syncId', getSyncStatus);

// Obtenir les données d'un étudiant
router.get('/students/:studentId', async (req, res) => {
  // TODO: Implémenter
  res.json({ message: 'Endpoint à implémenter' });
});

export { router as lmsRouter };

