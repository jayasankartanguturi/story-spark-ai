import { Post } from "../../models/post";
import baseApi from "../base_api/base.api";
import { READING_PROGRESS_URL } from "../base_api/base.endpoints";
import { tagTypes } from "../tag-types";

export interface IReadingProgressResponse {
  _id: string;
  userId: string;
  storyId: Post;
  progress: number;
  lastReadPosition: number;
  updatedAt: string;
}

const readingProgressApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    saveReadingProgress: build.mutation({
      query: (data: { storyId: string; progress: number; lastReadPosition: number }) => ({
        url: `/${READING_PROGRESS_URL}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypes.readingProgress, tagTypes.post],
    }),

    getReadingProgress: build.query({
      query: (storyId: string) => ({
        url: `/${READING_PROGRESS_URL}/${storyId}`,
        method: "GET",
      }),
      providesTags: (result, error, storyId) => [
        { type: tagTypes.readingProgress, id: storyId },
      ],
    }),

    getRecentReadingProgress: build.query({
      query: (limit?: number) => ({
        url: `/${READING_PROGRESS_URL}/recent`,
        method: "GET",
        params: limit ? { limit } : undefined,
      }),
      providesTags: [tagTypes.readingProgress],
    }),
  }),
});

export const {
  useSaveReadingProgressMutation,
  useGetReadingProgressQuery,
  useGetRecentReadingProgressQuery,
} = readingProgressApi;
export default readingProgressApi;
