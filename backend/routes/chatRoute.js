const express = require('express');
const { newChat, getChats } = require('../controllers/chatController');
const { isAuthenticated } = require('../middlewares/auth');

const router = express.Router();

router.route("/newChat").post(isAuthenticated, newChat);
router.route("/chats").get(isAuthenticated, getChats);

module.exports = router;