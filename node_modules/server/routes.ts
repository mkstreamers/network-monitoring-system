import express from 'express';
import { DiagramStorage } from './storage';
import { DiagramData } from '../shared/schema';
import { DEVICES } from '../devices';

const router = express.Router();
const storage = new DiagramStorage();

// Get list of all diagrams
router.get('/diagrams', async (req, res) => {
  try {
    const diagrams = await storage.listDiagrams();
    res.json(diagrams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to list diagrams' });
  }
});

// Get a specific diagram
router.get('/diagrams/:name', async (req, res) => {
  try {
    const diagram = await storage.loadDiagram(req.params.name);
    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }
    res.json(diagram);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load diagram' });
  }
});

// Save a diagram
router.post('/diagrams', async (req, res) => {
  try {
    const diagram: DiagramData = req.body;
    await storage.saveDiagram(diagram);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save diagram' });
  }
});

// Get available devices
router.get('/devices', (req, res) => {
  res.json(DEVICES);
});

export default router; 