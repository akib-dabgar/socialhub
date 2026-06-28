import Anthropic from '@anthropic-ai/sdk';

export const hasApiKey = !!(
    process.env.ANTHROPIC_API_KEY &&
    process.env.ANTHROPIC_API_KEY !== 'your_anthropic_key' &&
    process.env.ANTHROPIC_API_KEY.trim() !== ''
);

const anthropic = hasApiKey ? new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
}) : null;

export const callClaude = async (prompt: string, systemPrompt: string): Promise<string | null> => {
    if (anthropic) {
        try {
            const response = await anthropic.messages.create({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 1000,
                system: systemPrompt,
                messages: [{ role: 'user', content: prompt }]
            });
            const contentBlock = response.content[0];
            if (contentBlock && contentBlock.type === 'text') {
                return contentBlock.text;
            }
            return null;
        } catch (error) {
            console.error('Claude API call failed, falling back to Mock:', error);
            return null;
        }
    }
    return null;
};

export const getMockCaption = (imageDescription: string, tone: string) => {
    const desc = imageDescription.toLowerCase();
    let captions: string[] = [];

    if (desc.includes('sunset') || desc.includes('beach') || desc.includes('sea')) {
        if (tone === 'professional') {
            captions = [
                "Reflecting on today's milestones against a serene ocean horizon. 🌅📈 #businessgrowth",
                "Nature has a way of putting things into perspective. A peaceful sunset to conclude a productive week. #mindfulness",
                "Appreciating the balance between hard work and natural beauty. #reflection"
            ];
        } else if (tone === 'exciting') {
            captions = [
                "Chasing sunsets and coastal waves! 🌅🌊 Best night ever! #adventure",
                "Golden hour magic at the beach! Absolutely breathtaking! ✨ #wanderlust",
                "Nothing beats the thrill of the ocean breeze! Let's dive in! 🏄‍♂️ #beachday"
            ];
        } else { // casual
            captions = [
                "Sunset, sand, and good vibes. 🌅🏖️ Can't ask for more.",
                "Salt in the air, sand in my hair. 🌊 Vacation mode: ON.",
                "Just another beautiful sunset at the beach. #relax"
            ];
        }
    } else if (desc.includes('food') || desc.includes('coffee') || desc.includes('cafe')) {
        captions = [
            "But first, coffee. ☕️ Starting the day right.",
            "Good food = good mood. 🍔😋 Delicious experience!",
            "Cafe hopping on a beautiful afternoon. 🍰✨"
        ];
    } else if (desc.includes('code') || desc.includes('work') || desc.includes('laptop') || desc.includes('developer')) {
        captions = [
            "Turning coffee into code. ☕️💻 #developerlife",
            "Deep in the zone. Solving complex engineering challenges today. #tech",
            "Workspace views. Building production-grade features. 🚀"
        ];
    } else {
        captions = [
            `Enjoying this beautiful moment: ${imageDescription}. ✨`,
            `Simply the best. 🌟 #happy`,
            `Today was special. Cheers to more moments like this! 🙌`
        ];
    }

    return { captions };
};

export const getMockHashtags = (caption: string, category: string) => {
    const cat = category.toLowerCase();
    let hashtags: string[] = [];

    if (cat.includes('travel') || cat.includes('adventure')) {
        hashtags = [
            "#travel", "#wanderlust", "#adventure", "#travelphotography", "#explore",
            "#instatravel", "#travelgram", "#trip", "#vacation", "#landscape",
            "#naturelovers", "#backpacking", "#explorer", "#getaway", "#places"
        ];
    } else if (cat.includes('food') || cat.includes('cook')) {
        hashtags = [
            "#foodporn", "#yum", "#instafood", "#delicious", "#foodie",
            "#homemade", "#healthyfood", "#yummy", "#dinner", "#lunch",
            "#chef", "#cooking", "#foodgasm", "#recipe", "#foodpics"
        ];
    } else if (cat.includes('tech') || cat.includes('code')) {
        hashtags = [
            "#programming", "#coder", "#developer", "#webdev", "#software",
            "#javascript", "#reactjs", "#nodejs", "#tech", "#computerscience",
            "#geek", "#systemdesign", "#frontend", "#backend", "#codinglife"
        ];
    } else {
        hashtags = [
            "#instagood", "#photooftheday", "#happy", "#love", "#picoftheday",
            "#life", "#beautiful", "#photography", "#socialhub", "#style",
            "#nature", "#cool", "#trending", "#viral", "#vibe"
        ];
    }

    return { hashtags };
};

export const getMockComments = (postCaption: string, postAuthorName: string) => {
    return {
        suggestions: [
            `Absolutely love this, ${postAuthorName}! 🔥 Great post!`,
            `This is super inspiring! Thank you for sharing! 🙌`,
            `Wow! What a great capture! 🌟`
        ]
    };
};

export const getMockModeration = (caption: string = "") => {
    const blacklist = ["toxic", "abuse", "nsfw", "kill", "suicide", "spam", "scam"];
    const text = caption.toLowerCase();

    for (const word of blacklist) {
        if (text.includes(word)) {
            return { safe: false, reason: `Contains sensitive word: ${word}` };
        }
    }
    return { safe: true, reason: "" };
};
