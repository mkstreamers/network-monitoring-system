import { Router } from 'express';
import { DiagramStorage } from '../storage';
import { DEVICES } from '../devices';
import { auth } from '../middleware/auth';

const router = Router();

// Get list of available devices
router.get('/devices', auth, (req, res) => {
  res.json(DEVICES);
});

// Get list of saved diagrams
router.get('/list', auth, async (req, res) => {
  try {
    if (!req.user?.id) {
      throw new Error('User ID required');
    }

    const diagrams = await DiagramStorage.listDiagrams(req.user.id);
    res.json(diagrams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to list diagrams' });
  }
});

// Get a specific diagram
router.get('/:name', auth, async (req, res) => {
  try {
    if (!req.user?.id) {
      throw new Error('User ID required');
    }

    const diagram = await DiagramStorage.getDiagram(req.user.id, req.params.name);
    if (!diagram) {
      return res.status(404).json({ error: 'Diagram not found' });
    }
    res.json(diagram);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load diagram' });
  }
});

// Save a diagram
router.post('/:name', auth, async (req, res) => {
  try {
    if (!req.user?.id) {
      throw new Error('User ID required');
    }

    const diagram = await DiagramStorage.saveDiagram(
      req.user.id,
      req.params.name,
      req.body
    );
    res.json(diagram);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save diagram' });
  }
});

// Delete a diagram
router.delete('/:name', auth, async (req, res) => {
  try {
    if (!req.user?.id) {
      throw new Error('User ID required');
    }

    await DiagramStorage.deleteDiagram(req.user.id, req.params.name);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete diagram' });
  }
});

export default router; 