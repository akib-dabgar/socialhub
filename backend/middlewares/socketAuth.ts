import jwt from 'jsonwebtoken';
import { Socket } from 'socket.io';
import User, { IUser } from '../models/userModel';

declare module 'socket.io' {
    interface Socket {
        user?: IUser;
    }
}

const parseCookies = (cookieString: string): Record<string, string> => {
    if (!cookieString) return {};
    return cookieString.split(';').reduce((acc: Record<string, string>, pair) => {
        const [key, value] = pair.split('=').map(c => c.trim());
        if (key && value) {
            acc[key] = decodeURIComponent(value);
        }
        return acc;
    }, {});
};

const socketAuth = async (socket: Socket, next: (err?: Error) => void): Promise<void> => {
    try {
        const cookies = parseCookies(socket.handshake.headers.cookie || '');
        const token = cookies.token;

        if (!token) {
            return next(new Error('Authentication error: Token missing'));
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET environment variable is missing");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET) as { id: string };
        const user = await User.findById(decoded.id);

        if (!user) {
            return next(new Error('Authentication error: User not found'));
        }

        // Attach user info to socket
        socket.user = user;
        next();
    } catch (err) {
        return next(new Error('Authentication error: Invalid or expired token'));
    }
};

export = socketAuth;
