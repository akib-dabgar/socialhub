import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IChat extends Document {
    users: mongoose.Types.ObjectId[];
    latestMessage?: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const chatSchema = new Schema<IChat>(
    {
        users: [
            {
                type: Schema.Types.ObjectId,
                ref: "User"
            }
        ],
        latestMessage: {
            type: Schema.Types.ObjectId,
            ref: "Message"
        }
    },
    { timestamps: true }
);

const Chat: Model<IChat> = mongoose.model<IChat>("Chat", chatSchema);
export default Chat;
