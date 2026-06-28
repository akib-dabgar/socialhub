import mongoose, { Schema, Document, Model } from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export interface IUser extends Document {
    name: string;
    email: string;
    username: string;
    password?: string;
    avatar?: string;
    bio: string;
    website?: string;
    posts: mongoose.Types.ObjectId[];
    saved: mongoose.Types.ObjectId[];
    followers: mongoose.Types.ObjectId[];
    following: mongoose.Types.ObjectId[];
    resetPasswordToken?: string;
    resetPasswordExpiry?: Date;
    comparePassword(enteredPassword: string): Promise<boolean>;
    generateToken(): string;
    generateRefreshToken(): string;
    getResetPasswordToken(): Promise<string>;
}

const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: [true, "Please enter name"]
    },
    email: {
        type: String,
        required: [true, "Please enter email"],
        unique: true
    },
    username: {
        type: String,
        required: [true, "Please enter username"],
        minlength: [6, "Username must be of minimum 6 characters"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "Please enter password"],
        minlength: [6, "Password must be of minimum 6 characters"],
        select: false
    },
    avatar: {
        type: String
    },
    bio: {
        type: String,
        default: "Hi👋 Welcome To My Profile"
    },
    website: {
        type: String,
        trim: true
    },
    posts: [
        {
            type: Schema.Types.ObjectId,
            ref: "Post"
        }
    ],
    saved: [
        {
            type: Schema.Types.ObjectId,
            ref: "Post"
        }
    ],
    followers: [
        {
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    following: [
        {
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    resetPasswordToken: String,
    resetPasswordExpiry: Date
});

userSchema.pre<IUser>("save", async function(next) {
    if (this.isModified("password") && this.password) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

userSchema.methods.comparePassword = async function(enteredPassword: string): Promise<boolean> {
    if (!this.password) return false;
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.generateToken = function(): string {
    const secret = process.env.JWT_SECRET;
    const expire = process.env.JWT_EXPIRE;
    if (!secret || !expire) {
        throw new Error("JWT environment variables are missing");
    }
    return jwt.sign({ id: this._id }, secret, {
        expiresIn: expire as any
    });
};

userSchema.methods.generateRefreshToken = function(): string {
    const secret = process.env.JWT_REFRESH_SECRET;
    const expire = process.env.JWT_REFRESH_EXPIRE;
    if (!secret || !expire) {
        throw new Error("JWT Refresh environment variables are missing");
    }
    return jwt.sign({ id: this._id }, secret, {
        expiresIn: expire as any
    });
};

userSchema.methods.getResetPasswordToken = async function(): Promise<string> {
    const resetToken = crypto.randomBytes(20).toString("hex");

    this.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    this.resetPasswordExpiry = new Date(Date.now() + 15 * 60 * 1000);

    return resetToken;
};

const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);
export default User;
