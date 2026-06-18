const { exec } = require('child_process');
const util = require('util');
const fs = require('fs-extra');
const path = require('path');
const execPromise = util.promisify(exec);

const TEMP_DIR = '/tmp/openskycam/media';

// Create a folder at startup (if it doesn't exist)
fs.ensureDirSync(TEMP_DIR);

const stopMediaMTX = async () => {
  try {
    await execPromise('sudo systemctl stop mediamtx.service');
    await new Promise(r => setTimeout(r, 1000));
  } catch (error) {
    console.error(error);
    throw error;
  }
}

const startMediaMTX = async () => {
  try {
    await execPromise('sudo systemctl start mediamtx.service');
    await new Promise(r => setTimeout(r, 2000));
  } catch (error) {
    console.error(error);
    throw error;
  }
}

const capturePhoto = async () => {
  await stopMediaMTX();

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `photo_${timestamp}.jpg`;
  const filepath = path.join(TEMP_DIR, filename);

  try {
    await execPromise(`rpicam-jpeg -o ${filepath} --width 2592 --height 1944`);
    await startMediaMTX();
    return {
      filename,
      path: filepath,
      timestamp: new Date().toISOString()
    };
  } catch(error) {
    console.log(error);
    await startMediaMTX();
  }
}

module.exports = {
  capturePhoto,
}