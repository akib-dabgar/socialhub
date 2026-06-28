const express = require('express');
const { 
    generateCaption, 
    generateHashtags, 
    generateCommentSuggestions, 
    moderateContent 
} = require('../controllers/aiController');
const { isAuthenticated } = require('../middlewares/auth');

const router = express.Router();

router.route('/ai/caption').post(isAuthenticated, generateCaption);
router.route('/ai/hashtags').post(isAuthenticated, generateHashtags);
router.route('/ai/comment-suggestions').post(isAuthenticated, generateCommentSuggestions);
router.route('/ai/moderate').post(isAuthenticated, moderateContent);

module.exports = router;
