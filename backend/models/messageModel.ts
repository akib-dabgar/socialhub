import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMessage extends Document {
    sender: mongoose.Types.ObjectId;
    chatId: mongoose.Types.ObjectId;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}

const messageSchema = new Schema<IMessage>(
    {
        sender: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        chatId: {
            type: Schema.Types.ObjectId,
            ref: "Chat",
            required: true
        },
        content: {
            type: String,
            trim: true,
            required: true
        }
    },
    { timestamps: true }
);

const Message: Model<IMessage> = mongoose.model<IMessage>("Message", messageSchema);
export default Message;
