import { Types } from "mongoose";

export interface IReadingProgress {
  userId: Types.ObjectId;
  storyId: Types.ObjectId;
  progress: number; // percentage from 0 to 100
  lastReadPosition?: number; // scroll position offset
  createdAt?: Date;
  updatedAt?: Date;
}
