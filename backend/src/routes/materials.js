const express = require('express');
const router = express.Router();
const materialService = require('../services/materialService');
const assignmentService = require('../services/assignmentService');

router.get('/', async (req, res) => {
  try {
    const materials = await materialService.getAll();
    res.json(materials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const material = await materialService.getById(req.params.id);
    res.json(material);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const material = await materialService.create(req.body);
    res.status(201).json(material);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const material = await materialService.update(req.params.id, req.body);
    res.json(material);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await materialService.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

router.get('/:id/assignments', async (req, res) => {
  try {
    const history = await assignmentService.getHistory(req.params.id);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
