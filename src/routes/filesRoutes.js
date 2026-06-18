const express = require('express');
const router = express.Router();
const {
  handleGetFile,
  handleDeleteFile,
} = require('./../handlers/handleFiles');

router.get('/:fileName', handleGetFile);
router.delete('/:fileName', handleDeleteFile);

module.exports = router;