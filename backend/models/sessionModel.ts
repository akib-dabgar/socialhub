import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISession extends Document {
    user: mongoose.Types.ObjectId;
    token: string;
    userAgent?: string;
    ipAddress?: string;
    os?: string;
    browser?: string;
    isValid: boolean;
    expiresAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

const sessionSchema = new Schema<ISession>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    token: {
        type: String,
        required: true,
        unique: true
    },
    userAgent: {
        type: String
    },
    ipAddress: {
        type: String
    },
    os: {
        type: String
    },
    browser: {
        type: String
    },
    isValid: {
        type: Boolean,
        default: true
    },
    expiresAt: {
        type: Date,
        required: true
    }
}, { timestamps: true });

const Session: Model<ISession> = mongoose.model<ISession>('Session', sessionSchema);
export default Session;
