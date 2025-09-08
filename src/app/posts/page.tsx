'use client';

import { SessionAuth } from 'supertokens-auth-react/recipe/session';
import { useSessionContext } from 'supertokens-auth-react/recipe/session';
import { useUserProfile, usePosts, useUserPosts } from '@/shared/hooks';
import { Post } from '@/shared/types/posts';
import Link from 'next/link';

function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
          {post.title}
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400 ml-4 whitespace-nowrap">
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
        {post.article.substring(0, 150)}
        {post.article.length > 150 ? '...' : ''}
      </p>

      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          By: {post.userId}
        </span>
        <Link
          href={`/posts/${post.id}`}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium"
        >
          Read more →
        </Link>
      </div>
    </div>
  );
}

function PostsPageContent() {
  const session = useSessionContext();
  const { userProfile, profileLoading } = useUserProfile();

  const isAdmin = userProfile?.roles?.includes('Admin') || false;

  const {
    posts: allPosts,
    loading: allPostsLoading,
    error: allPostsError,
  } = usePosts();

  const posts = allPosts;
  const loading = allPostsLoading;
  const error = allPostsError;

  if (session.loading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Admin access control
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-8 text-center">
              <div className="text-red-600 dark:text-red-400">
                <svg
                  className="w-16 h-16 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M12 15v2m-6 0h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <h3 className="font-medium text-lg mb-2">Admin Access Required</h3>
                <p className="text-sm mb-6">
                  This page is restricted to administrators only. You need Admin role to view all posts.
                </p>
                <Link
                  href="/my-posts"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block mr-4"
                >
                  View My Posts
                </Link>
                <Link
                  href="/"
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              All Posts (Admin)
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              View and manage all posts in the system
            </p>
          </div>

          <div className="flex gap-4">
            <Link
              href="/posts/create"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Create New Post
            </Link>
            <Link
              href="/"
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {userProfile && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <span className="font-medium">Logged in as:</span>{' '}
                  {userProfile.email}
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-300">
                  <span className="font-medium">Roles:</span>{' '}
                  {userProfile.roles?.join(', ') || 'No roles assigned'}
                </p>
              </div>
              {isAdmin && (
                <span className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 px-3 py-1 rounded-full text-sm font-medium">
                  Admin Access
                </span>
              )}
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading posts...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 text-center">
            <div className="text-red-600 dark:text-red-400">
              <h3 className="font-medium text-lg mb-2">Error Loading Posts</h3>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-600 mb-4">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              {isAdmin ? 'No posts found' : 'No posts yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {isAdmin
                ? 'There are no posts in the system yet.'
                : "You haven't created any posts yet. Create your first post to get started!"}
            </p>
            <Link
              href="/posts/create"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block"
            >
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PostsPage() {
  return (
    <SessionAuth>
      <PostsPageContent />
    </SessionAuth>
  );
}
