import * as redis from 'redis';

let redisClient: any = null;

if (process.env.REDIS_URL) {
    redisClient = redis.createClient({
        url: process.env.REDIS_URL
    });

    redisClient.on('error', () => {
        // Suppress logs to avoid clutter, but keep track
    });

    redisClient.connect().catch(() => {
        // Fallback silently if redis server is not running
        redisClient = null;
    });
}

const memoryCache = new Map<string, any>();

export const getCache = async (key: string): Promise<any | null> => {
    try {
        if (redisClient && redisClient.isOpen) {
            const val = await redisClient.get(key);
            return val ? JSON.parse(val) : null;
        }
    } catch (err) {
        // Fallback to memory
    }
    return memoryCache.get(key) || null;
};

export const setCache = async (key: string, val: any, ttlSeconds: number = 3600): Promise<void> => {
    try {
        if (redisClient && redisClient.isOpen) {
            await redisClient.setEx(key, ttlSeconds, JSON.stringify(val));
            return;
        }
    } catch (err) {
        // Fallback to memory
    }
    memoryCache.set(key, val);
    setTimeout(() => {
        memoryCache.delete(key);
    }, ttlSeconds * 1000);
};
