const express = require('express');
const cors = require('cors');
const cameraRoutes = require('./routes/cameraRoutes');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/media', express.static('/tmp/openskycam/media'));

app.use('/api/camera', cameraRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});