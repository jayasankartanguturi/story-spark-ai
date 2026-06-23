import { Request, Response } from "express";
import httpStatus from "http-status";
import catchAsync from "../../../shared/catch_async";
import { routeParam } from "../../../shared/route_param";
import { getToken } from "../../middleware/token";
import sendResponse from "../../../shared/send_response";
import { ReadingProgressService } from "./reading_progress.service";

const saveOrUpdateProgress = catchAsync(async (req: Request, res: Response) => {
  const storyId = routeParam(req.body.storyId);
  const progress = Number(req.body.progress ?? 0);
  const lastReadPosition = Number(req.body.lastReadPosition ?? 0);
  const token = await getToken(req);

  const result = await ReadingProgressService.saveOrUpdateProgress(
    storyId,
    progress,
    lastReadPosition,
    token
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Reading progress saved successfully!",
    data: result,
  });
});

const getProgress = catchAsync(async (req: Request, res: Response) => {
  const storyId = routeParam(req.params.storyId);
  const token = await getToken(req);

  const result = await ReadingProgressService.getProgress(storyId, token);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Reading progress fetched successfully!",
    data: result,
  });
});

const getRecentProgress = catchAsync(async (req: Request, res: Response) => {
  const limit = Number(req.query.limit || 10);
  const token = await getToken(req);

  const result = await ReadingProgressService.getRecentProgress(token, limit);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Recently viewed stories fetched successfully!",
    data: result,
  });
});

export const ReadingProgressController = {
  saveOrUpdateProgress,
  getProgress,
  getRecentProgress,
};
