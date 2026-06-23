import { Schema, model } from "mongoose";
import { IReadingProgress } from "./reading_progress.interface";

const ReadingProgressSchema = new Schema<IReadingProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    storyId: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
      index: true,
    },
    progress: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
      default: 0,
    },
    lastReadPosition: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index to prevent duplicate entries for a user-story pair
ReadingProgressSchema.index({ userId: 1, storyId: 1 }, { unique: true });
// Index for fetching recent progress
ReadingProgressSchema.index({ userId: 1, updatedAt: -1 });

export const ReadingProgress = model<IReadingProgress>(
  "ReadingProgress",
  ReadingProgressSchema
);
