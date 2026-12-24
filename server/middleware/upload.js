// =============================================
// File Upload Middleware — Multer Configuration
// =============================================

const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { MAX_FILE_SIZE, ALLOWED_IMAGE_TYPES, ALLOWED_DOC_TYPES } = require('../config/constants');

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath = path.join(__dirname, '../uploads');

    // Organize uploads by type
    if (file.fieldname === 'avatar') {
      uploadPath = path.join(uploadPath, 'avatars');
    } else if (file.fieldname === 'vehicle_image') {
      uploadPath = path.join(uploadPath, 'vehicles');
    } else if (file.fieldname === 'gallery_image') {
      uploadPath = path.join(uploadPath, 'gallery');
    } else if (file.fieldname === 'id_proof') {
      uploadPath = path.join(uploadPath, 'documents');
    } else if (file.fieldname === 'package_image') {
      uploadPath = path.join(uploadPath, 'packages');
    } else if (file.fieldname === 'blog_image') {
      uploadPath = path.join(uploadPath, 'blog');
    } else {
      uploadPath = path.join(uploadPath, 'misc');
    }

    // Create directory if it doesn't exist
    const fs = require('fs');
    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${uuidv4()}${ext}`;
    cb(null, filename);
  }
});

// File filter for images
const imageFilter = (req, file, cb) => {
  if (ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG, PNG, and WebP images are allowed.'), false);
  }
};

// File filter for documents (images + PDF)
const docFilter = (req, file, cb) => {
  if (ALLOWED_DOC_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG, PNG, and PDF files are allowed.'), false);
  }
};

// Upload configurations
const uploadImage = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: MAX_FILE_SIZE }
});

const uploadDocument = multer({
  storage,
  fileFilter: docFilter,
  limits: { fileSize: MAX_FILE_SIZE }
});

module.exports = { uploadImage, uploadDocument };
