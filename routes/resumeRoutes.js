const express = require('express')
const multer = require('multer')
const resumeController = require('../controllers/resumeController.js')
const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});

const upload = multer({ storage: storage });

// Sample route for resume processing
router.post('/resume', upload.single('resume'), resumeController);

module.exports = router
