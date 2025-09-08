export interface Post {
  id: string;
  userId: string;
  title: string;
  article: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostRequest {
  title: string;
  article: string;
}

export interface PostsApiResponse {
  posts?: Post[];
  post?: Post;
  error?: string;
  message?: string;
}
