"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const storage_1 = require("../storage");
const devices_1 = require("../devices");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Get list of available devices
router.get('/devices', auth_1.auth, (req, res) => {
    res.json(devices_1.DEVICES);
});
// Get list of saved diagrams
router.get('/list', auth_1.auth, async (req, res) => {
    try {
        if (!req.user?.id) {
            throw new Error('User ID required');
        }
        const diagrams = await storage_1.DiagramStorage.listDiagrams(req.user.id);
        res.json(diagrams);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to list diagrams' });
    }
});
// Get a specific diagram
router.get('/:name', auth_1.auth, async (req, res) => {
    try {
        if (!req.user?.id) {
            throw new Error('User ID required');
        }
        const diagram = await storage_1.DiagramStorage.getDiagram(req.user.id, req.params.name);
        if (!diagram) {
            return res.status(404).json({ error: 'Diagram not found' });
        }
        res.json(diagram);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to load diagram' });
    }
});
// Save a diagram
router.post('/:name', auth_1.auth, async (req, res) => {
    try {
        if (!req.user?.id) {
            throw new Error('User ID required');
        }
        const diagram = await storage_1.DiagramStorage.saveDiagram(req.user.id, req.params.name, req.body);
        res.json(diagram);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to save diagram' });
    }
});
// Delete a diagram
router.delete('/:name', auth_1.auth, async (req, res) => {
    try {
        if (!req.user?.id) {
            throw new Error('User ID required');
        }
        await storage_1.DiagramStorage.deleteDiagram(req.user.id, req.params.name);
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete diagram' });
    }
});
exports.default = router;
