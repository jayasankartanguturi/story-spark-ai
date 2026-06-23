import ApiError from "../../../errors/api_error";
import { ITokenPayload } from "../../../interfaces/token";
import { User } from "../user/user.model";
import httpStatus from "http-status";
import { ReadingProgress } from "./reading_progress.model";
import { Post } from "../post/post.model";

const saveOrUpdateProgress = async (
  storyId: string,
  progress: number,
  lastReadPosition: number,
  token: ITokenPayload
) => {
  const { email } = token;
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(httpStatus.BAD_REQUEST, "User not found!");
  }

  const post = await Post.findOne({
    _id: storyId,
    isDeleted: { $ne: true },
  });
  if (!post) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Story not found!");
  }

  const result = await ReadingProgress.findOneAndUpdate(
    { userId: user._id, storyId: post._id },
    {
      progress,
      lastReadPosition,
    },
    { upsert: true, new: true }
  );

  return result;
};

const getProgress = async (storyId: string, token: ITokenPayload) => {
  const { email } = token;
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(httpStatus.BAD_REQUEST, "User not found!");
  }

  const progressRecord = await ReadingProgress.findOne({
    userId: user._id,
    storyId,
  });

  return progressRecord || { progress: 0, lastReadPosition: 0 };
};

const getRecentProgress = async (token: ITokenPayload, limit: number = 10) => {
  const { email } = token;
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(httpStatus.BAD_REQUEST, "User not found!");
  }

  const progressList = await ReadingProgress.find({ userId: user._id })
    .sort({ updatedAt: -1 })
    .limit(limit)
    .populate({
      path: "storyId",
      populate: [
        { path: "author", select: "name email createdAt" }
      ]
    });

  // Filter out records where the story doesn't exist or is deleted
  const filtered = progressList.filter(
    (p) => p.storyId && !(p.storyId as any).isDeleted
  );

  return filtered;
};

export const ReadingProgressService = {
  saveOrUpdateProgress,
  getProgress,
  getRecentProgress,
};
