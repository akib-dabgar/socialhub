import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IComment {
    user: mongoose.Types.ObjectId;
    comment: string;
}

export interface IPost extends Document {
    caption?: string;
    image?: string;
    postedBy: mongoose.Types.ObjectId;
    likes: mongoose.Types.ObjectId[];
    comments: IComment[];
    savedBy: mongoose.Types.ObjectId[];
    createdAt: Date;
}

const postSchema = new Schema<IPost>({
    caption: {
        type: String,
        trim: true
    },
    image: {
        type: String
    },
    postedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    likes: [
        {
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    comments: [
        {
            user: {
                type: Schema.Types.ObjectId,
                ref: "User",
                required: true
            },
            comment: {
                type: String,
                required: true,
                trim: true
            }
        }
    ],
    savedBy: [
        {
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Post: Model<IPost> = mongoose.model<IPost>("Post", postSchema);
export default Post;
