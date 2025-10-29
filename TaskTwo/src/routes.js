const express = require('express');
const router = express.Router();
const counter = require('./counter');
const logger = require('./logger');

router.get('/counter-increase', (req, res) => {
  logger.info(`[ENDPOINT] GET '/counter-increase'`);
  const newCount = counter.increase();
  res.json({ count: newCount });
});

router.get('/counter-read', (req, res) => {
  logger.info(`[ENDPOINT] GET '/counter-read'`);
  const current = counter.read();
  res.json({ count: current });
});

router.get('/counter-reset', (req, res) => {
  logger.info(`[ENDPOINT] GET '/counter-reset'`);
  const resetValue = counter.reset();
  res.json({ count: resetValue });
});

module.exports = router;
