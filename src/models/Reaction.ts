import mongoose, { Schema, Document } from "mongoose";

export interface IReaction extends Document {
  telegramFileId: string;
  fileName?: string;
  fileSize: number;
  mimeType?: string;
  duration: number;

  title: string;
  description: string;

  createdAt: Date;
}

const ReactionSchema = new Schema<IReaction>({
  telegramFileId: { type: String, required: true },
  fileName: String,
  fileSize: { type: Number, required: true },
  mimeType: String,
  duration: { type: Number, required: true },

  title: { type: String, required: true },
  description: { type: String, required: true },

  createdAt: { type: Date, default: Date.now },
});

// text search index
ReactionSchema.index({ title: "text", description: "text" });

export const Reaction = mongoose.model<IReaction>("Reaction", ReactionSchema);
