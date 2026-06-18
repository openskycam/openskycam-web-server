const cameraService = require('./../services/cameraService');

const handleCapture = async (req, res, next) => {
  try {
    const result = await cameraService.capturePhoto();

    res.status(201).json({
      status: 'success',
      data: {
        filename: result.filename,
        path: result.path,
        url: `${req.protocol}://${req.get('host')}/api/files/${result.filename}`
      },
    })
  } catch(error) {
    next(error);
  }
}

module.exports = {
  handleCapture,
}