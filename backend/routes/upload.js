import express from 'express';
import { upload } from '../config/cloudinary.js';
const router = express.Router();
// POST upload single watch image to Cloudinary
router.post('/', (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      console.error('Cloudinary Upload Error:', err);
      return res.status(500).json({ success: false, message: 'Cloudinary upload failed', error: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded' });
    }
    console.log('Cloudinary Upload Success:', req.file.path);
    res.json({
      success: true,
      imageUrl: req.file.path,
      publicId: req.file.filename
    });
  });
});
// POST multiple watch gallery images to Cloudinary
router.post('/multiple', upload.array('images', 5), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No image files uploaded' });
    }
    const imageUrls = req.files.map(file => file.path);
    res.json({
      success: true,
      imageUrls
    });
  } catch (err) {
    console.error('Cloudinary Multiple Upload Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});
export default router;
