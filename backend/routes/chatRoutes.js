const {newPrivateChat} = require('../controllers/chatController');
const express = require('express');
const router = express.Router();
const {protect} = require('../middleware/authMiddleware');

router.route('/newPrivateChat').post(protect, newPrivateChat);

module.exports = router;