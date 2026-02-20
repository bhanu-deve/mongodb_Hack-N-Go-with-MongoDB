const express = require('express');
const router = express.Router();
const MigrationJob = require('../models/MigrationJob');

router.get('/', async (req, res) => {
  const jobs = await MigrationJob.find().sort({ createdAt: -1 }).limit(50);
  res.json(jobs);
});

router.post('/', async (req, res) => {
  const job = new MigrationJob(req.body);
  await job.save();
  res.status(201).json(job);
});

router.get('/:id', async (req, res) => {
  const job = await MigrationJob.findById(req.params.id);
  if (!job) return res.status(404).json({ error: 'Not found' });
  res.json(job);
});

module.exports = router;
