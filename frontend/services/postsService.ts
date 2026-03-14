import api from "./api";

export type CreatePostPayload = {
  company_name: string;
  company_email: string;
  description: string;
  tags: string[];
  language: string;
  location: string;
  work_type: string;
};

export type PostResponse = {
  id: number;
  company_name: string;
  company_email: string;
  description: string;
  tags: string[];
  location: string;
  work_type: string;
  language: string;
  created_at: string;
  updated_at: string;
};

export type AllPostsResponse = {
  results: PostResponse[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
};

export const createPostApi = (data: CreatePostPayload) =>
  api.post<PostResponse>("/posts/", data);

export const getPostsApi = () => api.get<PostResponse[]>("/posts/");

export const getPostApi = (id: number) =>
  api.get<PostResponse>(`/posts/${id}/`);

export const getLatestPostsApi = () =>
  api.get<PostResponse[]>("/posts/latest/");

export const getAllPostsApi = (page: number, search?: string) =>
  api.get<AllPostsResponse>("/posts/all/", {
    params: {
      page,
      ...(search ? { search } : {}),
    },
  });

export const getPublicPostApi = (id: number) =>
  api.get<PostResponse>(`/posts/public/${id}/`);

export const applyToPostApi = (postId: number) =>
  api.post<{ detail: string }>(`/posts/${postId}/apply/`);

export const getMyAppliedIdsApi = () =>
  api.get<{ post_ids: number[] }>("/posts/applied-ids/");

export type ApplicationResponse = {
  id: number;
  applicant_email: string;
  applicant_name: string;
  created_at: string;
};

export const getPostApplicationsApi = (postId: number) =>
  api.get<ApplicationResponse[]>(`/posts/${postId}/applications/`);

export type MyApplicationItem = {
  post: PostResponse;
  applied_at: string;
};

export const getMyApplicationsApi = () =>
  api.get<MyApplicationItem[]>("/posts/my-applications/");
