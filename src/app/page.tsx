'use client';

import { SessionAuth } from 'supertokens-auth-react/recipe/session';
import { signOut } from 'supertokens-auth-react/recipe/session';
import { useRouter } from 'next/navigation';
import { useSessionContext } from 'supertokens-auth-react/recipe/session';
import { useUserProfile } from '@/shared/hooks';
import Link from 'next/link';

/**
 * This component is rendered for logged-in users.
 */
function HomePageContent() {
  const session = useSessionContext();
  const router = useRouter();
  const { userProfile, profileLoading, error } = useUserProfile();

  async function onLogout() {
    await signOut();
    router.push('/auth');
  }

  // The session is still being verified, show a loading state.
  if (session.loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="font-sans flex items-center justify-center min-h-screen">
      <main className="flex flex-col gap-4 items-center text-center">
        <h1 className="text-3xl font-bold">
          Welcome
          {userProfile?.first_name ? `, ${userProfile.first_name}` : ''}!
        </h1>
        <p>You are successfully logged in.</p>

        {/* User Profile Section */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <h2 className="text-lg font-semibold mb-3">
            Your Profile Information
          </h2>

          {profileLoading ? (
            <p className="text-sm text-gray-600">Loading profile...</p>
          ) : error ? (
            <div className="text-red-600 text-sm">
              <p className="font-medium">Error loading profile:</p>
              <p>{error}</p>
            </div>
          ) : userProfile ? (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Email:</span>
                <span className="text-sm">{userProfile.email}</span>
              </div>
              {userProfile.first_name && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">First Name:</span>
                  <span className="text-sm">{userProfile.first_name}</span>
                </div>
              )}
              {userProfile.last_name && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Last Name:</span>
                  <span className="text-sm">{userProfile.last_name}</span>
                </div>
              )}
              {userProfile.age && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Age:</span>
                  <span className="text-sm">{userProfile.age}</span>
                </div>
              )}
              {userProfile.roles && userProfile.roles.length > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Roles:</span>
                  <span className="text-sm">
                    {userProfile.roles.join(', ')}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-600">No profile data available.</p>
          )}
        </div>

        <div className="mt-4">
          <p className="text-sm">Your user ID is:</p>
          <code className="bg-gray-200 dark:bg-gray-800 font-mono font-semibold px-2 py-1 rounded text-sm">
            {session.userId}
          </code>
        </div>

        <div className="mt-6 flex gap-4">
          <Link
            href="/my-posts"
            className="rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-colors flex items-center justify-center font-medium h-10 px-5"
          >
            My Posts
          </Link>
          {userProfile?.roles?.includes('Admin') && (
            <Link
              href="/posts"
              className="rounded-full bg-red-600 hover:bg-red-700 text-white transition-colors flex items-center justify-center font-medium h-10 px-5"
            >
              View All Posts
            </Link>
          )}
          <button
            onClick={onLogout}
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 font-medium h-10 px-5"
          >
            Logout
          </button>
        </div>
      </main>
    </div>
  );
}

/**
 * This is the main Home page component.
 * It uses SessionAuth to protect the route.
 */
export default function Home() {
  return (
    <SessionAuth>
      <HomePageContent />
    </SessionAuth>
  );
}
