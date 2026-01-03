const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'public/uploads/' });
const {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
  uploadAvatar,
} = require('../controllers/contactControllers');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getContacts);
router.post('/', protect, createContact);
router.put('/:id', protect, updateContact);
router.delete('/:id', protect, deleteContact);
router.post('/:id/avatar', protect, upload.single('avatar'), uploadAvatar);

module.exports = router;
