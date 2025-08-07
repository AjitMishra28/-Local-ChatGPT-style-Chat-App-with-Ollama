const express = require('express');
const router = express.Router();
const { createChat, sendMessage } = require('../controllers/chatController');

router.post('/', createChat);
router.post('/:chatId/message', sendMessage);

module.exports = router;
