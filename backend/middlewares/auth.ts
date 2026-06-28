import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/userModel';
import ErrorHandler = require('../utils/errorHandler');
import catchAsync = require('./catchAsync');

declare global {
    namespace Express {
        interface Request {
            user?: IUser | null;
        }
    }
}

export const isAuthenticated = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { token } = req.cookies;

    if (!token) {
        return next(new ErrorHandler("Please Login to Access", 401));
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET environment variable is missing");
    }

    const decodedData = jwt.verify(token, process.env.JWT_SECRET) as { id: string };
    req.user = await User.findById(decodedData.id);
    next();
});
