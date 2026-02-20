const express = require('express');
const router = express.Router();
const migrationEngine = require('../services/migrationEngine');
const MigrationJob = require('../models/MigrationJob');

router.post('/start/:id', async (req, res) => {
  const job = await MigrationJob.findById(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  job.status = 'running';
  await job.save();

  migrationEngine.runMigration(job).then(async (result) => {
    job.status = 'completed';
    job.results = result;
    await job.save();
  }).catch(async (err) => {
    job.status = 'failed';
    await job.save();
  });

  res.json({ message: 'migration started' });
});

module.exports = router;
