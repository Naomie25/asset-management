const express = require('express');
const router = express.Router();
const entityService = require('../services/entityService');

router.get('/', async (req, res) => {
  try {
    const entities = await entityService.getAll(req.query.type);
    res.json(entities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const entity = await entityService.getById(req.params.id);
    res.json(entity);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const entity = await entityService.create(req.body);
    res.status(201).json(entity);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const entity = await entityService.update(req.params.id, req.body);
    res.json(entity);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await entityService.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

module.exports = router;
