import { pool } from '../config/database.js';
import { syncMoodleData, syncCanvasData } from '../services/lmsSync.service.js';
import { logger } from '../utils/logger.js';

export const syncFromMoodle = async (req, res, next) => {
  try {
    const { moodleUrl, apiKey, courseIds } = req.body;
    
    if (!moodleUrl || !apiKey) {
      return res.status(400).json({ 
        error: 'moodleUrl et apiKey sont requis' 
      });
    }

    const syncId = await syncMoodleData(moodleUrl, apiKey, courseIds);
    
    res.status(202).json({ 
      message: 'Synchronisation Moodle démarrée',
      syncId 
    });
  } catch (error) {
    logger.error('Error syncing from Moodle:', error);
    next(error);
  }
};

export const syncFromCanvas = async (req, res, next) => {
  try {
    const { canvasUrl, accessToken, courseIds } = req.body;
    
    if (!canvasUrl || !accessToken) {
      return res.status(400).json({ 
        error: 'canvasUrl et accessToken sont requis' 
      });
    }

    const syncId = await syncCanvasData(canvasUrl, accessToken, courseIds);
    
    res.status(202).json({ 
      message: 'Synchronisation Canvas démarrée',
      syncId 
    });
  } catch (error) {
    logger.error('Error syncing from Canvas:', error);
    next(error);
  }
};

export const getSyncStatus = async (req, res, next) => {
  try {
    const { syncId } = req.params;
    
    const result = await pool.query(
      'SELECT * FROM sync_logs WHERE id = $1',
      [syncId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Sync non trouvé' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    logger.error('Error getting sync status:', error);
    next(error);
  }
};

