'use client';

import { useState } from 'react';
import { SessionAuth } from 'supertokens-auth-react/recipe/session';
import { useRouter } from 'next/navigation';
import { useCreatePost } from '@/shared/hooks';
import Link from 'next/link';

function CreatePostPageContent() {
  const router = useRouter();
  const { createPost, loading, error } = useCreatePost();

  const [title, setTitle] = useState('');
  const [article, setArticle] = useState('');
  const [validationErrors, setValidationErrors] = useState<{
    title?: string;
    article?: string;
  }>({});

  const validateForm = () => {
    const errors: { title?: string; article?: string } = {};

    if (!title.trim()) {
      errors.title = 'Title is required';
    } else if (title.length > 255) {
      errors.title = 'Title must be 255 characters or less';
    }

    if (!article.trim()) {
      errors.article = 'Article content is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const post = await createPost({
      title: title.trim(),
      article: article.trim(),
    });

    if (post) {
      router.push('/my-posts');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Create New Post
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Share your thoughts with the community
              </p>
            </div>

            <Link
              href="/my-posts"
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Back to My Posts
            </Link>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Post Title *
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white ${
                    validationErrors.title
                      ? 'border-red-500 dark:border-red-500'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Enter your post title (max 255 characters)"
                  maxLength={255}
                />
                {validationErrors.title && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {validationErrors.title}
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {title.length}/255 characters
                </p>
              </div>

              <div>
                <label
                  htmlFor="article"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Article Content *
                </label>
                <textarea
                  id="article"
                  value={article}
                  onChange={e => setArticle(e.target.value)}
                  rows={12}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white resize-vertical ${
                    validationErrors.article
                      ? 'border-red-500 dark:border-red-500'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="Write your article content here..."
                />
                {validationErrors.article && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {validationErrors.article}
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {article.length} characters
                </p>
              </div>

              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <div className="text-red-600 dark:text-red-400">
                    <h3 className="font-medium text-sm mb-1">
                      Error Creating Post
                    </h3>
                    <p className="text-sm">{error}</p>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Creating Post...
                    </span>
                  ) : (
                    'Create Post'
                  )}
                </button>

                <Link
                  href="/my-posts"
                  className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-center"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CreatePostPage() {
  return (
    <SessionAuth>
      <CreatePostPageContent />
    </SessionAuth>
  );
}
