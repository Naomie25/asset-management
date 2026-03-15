const express = require('express');
const router = express.Router();
const assignmentService = require('../services/assignmentService');

router.post('/', async (req, res) => {
  try {
    const assignment = await assignmentService.assign(req.body);
    res.status(201).json(assignment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id/unassign', async (req, res) => {
  try {
    const assignment = await assignmentService.unassign(req.params.id);
    res.json(assignment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
