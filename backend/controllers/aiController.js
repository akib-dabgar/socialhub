const crypto = require('crypto');
const { getCache, setCache } = require('../utils/aiCache');
const { 
    callClaude, 
    getMockCaption, 
    getMockHashtags, 
    getMockComments, 
    getMockModeration,
    hasApiKey 
} = require('../utils/aiClient');
const catchAsync = require('../middlewares/catchAsync');
const ErrorHandler = require('../utils/errorHandler');

const extractJson = (textString) => {
    let clean = textString.trim();
    if (clean.startsWith('```')) {
        clean = clean.replace(/^```(json)?/i, '').replace(/```$/s, '').trim();
    }
    try {
        return JSON.parse(clean);
    } catch (err) {
        // Fallback: parse array using regex if formatting failed
        console.error("Failed to parse JSON string:", textString);
        throw err;
    }
};

// Generate Caption
exports.generateCaption = catchAsync(async (req, res, next) => {
    const { imageDescription, tone = 'casual' } = req.body;

    if (!imageDescription) {
        return next(new ErrorHandler("Image description is required", 400));
    }

    const cacheKey = `ai:caption:${crypto.createHash('md5').update(imageDescription + tone).digest('hex')}`;
    const cached = await getCache(cacheKey);
    if (cached) {
        return res.status(200).json({ success: true, ...cached });
    }

    let result = null;

    if (hasApiKey) {
        const prompt = `Generate 3 engaging captions for: "${imageDescription}". Tone: ${tone}. Max 150 chars each, include 1-2 emojis. Return ONLY JSON matching this structure: { "captions": ["caption 1", "caption 2", "caption 3"] }`;
        const systemPrompt = "You are an socialhub caption expert. Always return responses in valid, raw JSON format.";
        
        try {
            const rawResponse = await callClaude(prompt, systemPrompt);
            if (rawResponse) {
                result = extractJson(rawResponse);
            }
        } catch (err) {
            console.error("Claude call failed, using mock fallbacks:", err);
        }
    }

    if (!result) {
        result = getMockCaption(imageDescription, tone);
    }

    await setCache(cacheKey, result, 3600); // cache for 1 hour

    res.status(200).json({
        success: true,
        ...result
    });
});

// Generate Hashtags
exports.generateHashtags = catchAsync(async (req, res, next) => {
    const { caption, category = 'general' } = req.body;

    if (!caption) {
        return next(new ErrorHandler("Caption is required", 400));
    }

    const cacheKey = `ai:hashtags:${crypto.createHash('md5').update(caption + category).digest('hex')}`;
    const cached = await getCache(cacheKey);
    if (cached) {
        return res.status(200).json({ success: true, ...cached });
    }

    let result = null;

    if (hasApiKey) {
        const prompt = `Generate 15 socialhub hashtags for: "${caption}". Category: ${category}. Mix: 3 trending (1M+ posts), 7 medium, 5 niche. Return ONLY JSON matching this structure: { "hashtags": ["#tag1", "#tag2", ...] }`;
        const systemPrompt = "You are an socialhub hashtag marketing expert. Always return responses in valid, raw JSON format.";

        try {
            const rawResponse = await callClaude(prompt, systemPrompt);
            if (rawResponse) {
                result = extractJson(rawResponse);
            }
        } catch (err) {
            console.error("Claude call failed, using mock fallbacks:", err);
        }
    }

    if (!result) {
        result = getMockHashtags(caption, category);
    }

    await setCache(cacheKey, result, 3600);

    res.status(200).json({
        success: true,
        ...result
    });
});

// Generate Comment Suggestions
exports.generateCommentSuggestions = catchAsync(async (req, res, next) => {
    const { postCaption, postAuthorName = 'User' } = req.body;

    if (!postCaption) {
        return next(new ErrorHandler("Post caption is required", 400));
    }

    const cacheKey = `ai:suggestions:${crypto.createHash('md5').update(postCaption + postAuthorName).digest('hex')}`;
    const cached = await getCache(cacheKey);
    if (cached) {
        return res.status(200).json({ success: true, ...cached });
    }

    let result = null;

    if (hasApiKey) {
        const prompt = `Generate 3 friendly, short comment suggestions for this post by ${postAuthorName} with caption: "${postCaption}". One comment should be enthusiastic, one supportive, one conversational. Max 80 chars each, include 1 emoji. Return ONLY JSON matching this structure: { "suggestions": ["...", "...", "..."] }`;
        const systemPrompt = "You are an socialhub assistant helping users write engaging comments. Always return responses in valid, raw JSON format.";

        try {
            const rawResponse = await callClaude(prompt, systemPrompt);
            if (rawResponse) {
                result = extractJson(rawResponse);
            }
        } catch (err) {
            console.error("Claude call failed, using mock fallbacks:", err);
        }
    }

    if (!result) {
        result = getMockComments(postCaption, postAuthorName);
    }

    await setCache(cacheKey, result, 1800); // cache for 30 mins

    res.status(200).json({
        success: true,
        ...result
    });
});

// Moderate Content
exports.moderateContent = catchAsync(async (req, res, next) => {
    const { caption, imageUrl } = req.body;

    if (!caption && !imageUrl) {
        return next(new ErrorHandler("Caption or Image URL is required for moderation", 400));
    }

    let result = null;

    if (hasApiKey && caption) {
        const prompt = `Evaluate the safety of this socialhub post caption: "${caption}". Detect spam, extreme toxicity, abuse, hate speech, or NSFW topics. Return ONLY JSON matching this structure: { "safe": true/false, "reason": "reason if unsafe, else empty string" }`;
        const systemPrompt = "You are a content moderation AI. Always return responses in valid, raw JSON format.";

        try {
            const rawResponse = await callClaude(prompt, systemPrompt);
            if (rawResponse) {
                result = extractJson(rawResponse);
            }
        } catch (err) {
            console.error("Claude call failed, using mock fallbacks:", err);
        }
    }

    if (!result) {
        result = getMockModeration(caption || "");
    }

    res.status(200).json({
        success: true,
        ...result
    });
});
