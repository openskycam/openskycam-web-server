const fs = require('fs-extra');
const path = require('path');

const TEMP_DIR = '/tmp/openskycam/media';

const handleGetFile = async (req, res, next) => {
  try {
    const { fileName } = req.params;
    const filePath = path.join(TEMP_DIR, fileName);

    if (!await fs.pathExists(filePath)) {
      res.status(404).json({
        status: 'failed',
        message: `File "${fileName}" not found.`
      });

      return;
    }

    res.sendFile(filePath);
  } catch(error) {
    next(error);
  }
}

const handleDeleteFile = async (req, res, next) => {
  try {
    const { fileName } = req.params;
    const filePath = path.join(TEMP_DIR, fileName);

    if (!await fs.pathExists(filePath)) {
      res.status(404).json({
        status: 'failed',
        message: `File "${fileName}" not found.`
      });

      return;
    }

    await fs.remove(filePath);

    res.json({
      stasus: 'success',
      data: null,
    });
  } catch(error) {
    next(error);
  }
}

module.exports = {
  handleGetFile,
  handleDeleteFile,
}