const { exec } = require('child_process');
const util = require('util');
const fs = require('fs-extra');
const path = require('path');
const execPromise = util.promisify(exec);

const TEMP_DIR = '/tmp/openskycam/media';

// Create a folder at startup (if it doesn't exist)
fs.ensureDirSync(TEMP_DIR);

const capturePhoto = async () => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `photo_${timestamp}.jpg`;
  const filepath = path.join(TEMP_DIR, filename);

  try {
    await execPromise(`rpicam-jpeg -o ${filepath} --width 1920 --height 1080`);

    return {
      filename,
      path: filepath,
      timestamp: new Date().toISOString()
    };
  } catch(error) {
    console.log(error);
  }
}

module.exports = {
  capturePhoto,
}