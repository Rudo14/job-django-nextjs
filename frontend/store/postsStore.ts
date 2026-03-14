import { create } from "zustand";
import { getApiErrorMessage } from "../lib/apiError";
import {
  applyToPostApi,
  createPostApi,
  getPostApi,
  getPostsApi,
  getLatestPostsApi,
  getAllPostsApi,
  getPublicPostApi,
  getMyAppliedIdsApi,
  getMyApplicationsApi,
  getPostApplicationsApi,
  type CreatePostPayload,
  type PostResponse,
  type AllPostsResponse,
  type ApplicationResponse,
  type MyApplicationItem,
} from "../services/postsService";

type PostsState = {
  posts: PostResponse[];
  latestPosts: PostResponse[];
  allPosts: PostResponse[];
  allPostsPage: number;
  allPostsTotalPages: number;
  currentPost: PostResponse | null;
  appliedPostIds: number[];
  postApplications: ApplicationResponse[];
  myApplications: MyApplicationItem[];
  isLoading: boolean;
  error: string | null;
  createPost: (data: CreatePostPayload) => Promise<void>;
  fetchPosts: () => Promise<void>;
  fetchLatestPosts: () => Promise<void>;
  fetchAllPosts: (page?: number, search?: string) => Promise<void>;
  fetchPost: (id: number) => Promise<void>;
  fetchPublicPost: (id: number) => Promise<void>;
  fetchAppliedPostIds: () => Promise<void>;
  fetchMyApplications: () => Promise<void>;
  applyToPost: (postId: number) => Promise<void>;
  fetchPostApplications: (postId: number) => Promise<void>;
};

export const usePostsStore = create<PostsState>()((set) => ({
  posts: [],
  latestPosts: [],
  allPosts: [],
  allPostsPage: 1,
  allPostsTotalPages: 1,
  currentPost: null,
  appliedPostIds: [],
  postApplications: [],
  myApplications: [],
  isLoading: false,
  error: null,

  createPost: async (data) => {
    set({ isLoading: true, error: null });
    try {
      await createPostApi(data);
      set({ isLoading: false });
    } catch (err: unknown) {
      set({
        error: getApiErrorMessage(err, "Failed to create job"),
        isLoading: false,
      });
      throw err;
    }
  },

  fetchPosts: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getPostsApi();
      set({ posts: res.data ?? [], isLoading: false });
    } catch (err: unknown) {
      set({
        error: getApiErrorMessage(err, "Failed to load jobs"),
        isLoading: false,
      });
    }
  },

  fetchLatestPosts: async () => {
    set({ error: null });
    try {
      const res = await getLatestPostsApi();
      set({ latestPosts: res.data ?? [] });
    } catch {
      set({ latestPosts: [] });
    }
  },

  fetchAllPosts: async (page = 1, search?: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await getAllPostsApi(page, search);
      const data: AllPostsResponse | undefined = res.data;
      set({
        allPosts: data?.results ?? [],
        allPostsPage: data?.page ?? page,
        allPostsTotalPages: data?.total_pages ?? 1,
        isLoading: false,
      });
    } catch (err: unknown) {
      set({
        error: getApiErrorMessage(err, "Failed to load jobs"),
        isLoading: false,
      });
    }
  },

  fetchPost: async (id: number) => {
    set({
      isLoading: true,
      error: null,
      currentPost: null,
      postApplications: [],
    });
    try {
      const res = await getPostApi(id);
      set({ currentPost: res.data ?? null, isLoading: false });
    } catch (err: unknown) {
      set({
        error: getApiErrorMessage(err, "Failed to load job"),
        isLoading: false,
      });
    }
  },

  fetchPublicPost: async (id: number) => {
    set({ isLoading: true, error: null, currentPost: null });
    try {
      const res = await getPublicPostApi(id);
      set({ currentPost: res.data ?? null, isLoading: false });
    } catch (err: unknown) {
      set({
        error: getApiErrorMessage(err, "Failed to load job"),
        isLoading: false,
      });
    }
  },

  fetchAppliedPostIds: async () => {
    try {
      const res = await getMyAppliedIdsApi();
      set({ appliedPostIds: res.data?.post_ids ?? [] });
    } catch {
      set({ appliedPostIds: [] });
    }
  },

  applyToPost: async (postId: number) => {
    try {
      await applyToPostApi(postId);
      set((state) => ({
        appliedPostIds: state.appliedPostIds.includes(postId)
          ? state.appliedPostIds
          : [...state.appliedPostIds, postId],
      }));
    } catch (err: unknown) {
      set({ error: getApiErrorMessage(err, "Failed to record application") });
      throw err;
    }
  },

  fetchPostApplications: async (postId: number) => {
    set({ error: null });
    try {
      const res = await getPostApplicationsApi(postId);
      set({ postApplications: res.data ?? [] });
    } catch (err: unknown) {
      set({
        postApplications: [],
        error: getApiErrorMessage(err, "Failed to load applicants"),
      });
    }
  },

  fetchMyApplications: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await getMyApplicationsApi();
      set({ myApplications: res.data ?? [], isLoading: false });
    } catch (err: unknown) {
      set({
        myApplications: [],
        error: getApiErrorMessage(err, "Failed to load your applications"),
        isLoading: false,
      });
    }
  },
}));
