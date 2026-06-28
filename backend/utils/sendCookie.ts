import { Request, Response } from 'express';
import parseUserAgent = require('./deviceParser');
import Session from '../models/sessionModel';
import { IUser } from '../models/userModel';

const sendCookie = async (user: IUser, statusCode: number, req: Request, res: Response): Promise<void> => {
    const token = user.generateToken();
    const refreshToken = user.generateRefreshToken();

    // Device parsing and session tracking
    const userAgent = (req.headers['user-agent'] as string) || "";
    const ipAddress = req.ip || req.socket.remoteAddress || (req as any).connection?.remoteAddress || "";
    const { os, browser } = parseUserAgent(userAgent);

    const refreshExpiryDays = parseInt(process.env.COOKIE_EXPIRE || "7", 10);
    const expiresAt = new Date(Date.now() + refreshExpiryDays * 24 * 60 * 60 * 1000);

    // Save session to MongoDB
    await Session.create({
        user: user._id,
        token: refreshToken,
        userAgent,
        ipAddress,
        os,
        browser,
        expiresAt
    });

    const isProduction = process.env.NODE_ENV === 'production';

    // Access Token Cookie options
    const accessTokenOptions = {
        maxAge: 15 * 60 * 1000, // 15 minutes
        httpOnly: true,
        secure: isProduction,
        sameSite: 'lax' as const
    };

    // Refresh Token Cookie options
    const refreshTokenOptions = {
        expires: expiresAt,
        httpOnly: true,
        path: '/api/v1/refresh', // only sent to refresh endpoint
        secure: isProduction,
        sameSite: 'lax' as const
    };

    res.status(statusCode)
        .cookie('token', token, accessTokenOptions)
        .cookie('refreshToken', refreshToken, refreshTokenOptions)
        .json({
            success: true,
            user,
        });
};

export = sendCookie;
