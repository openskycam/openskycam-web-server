const express = require('express');
const router = express.Router();
const { 
  handleCapture,
} = require('./../handlers/handleCamera');

router.post('/capture', handleCapture);

module.exports = router;