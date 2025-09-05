'use client';

import {
  SessionAuth,
  useSessionContext,
} from 'supertokens-auth-react/recipe/session';
import { signOut } from 'supertokens-auth-react/recipe/session';
import { useRouter } from 'next/navigation';

/**
 * This component is rendered for logged-in users.
 */
function HomePageContent() {
  const session = useSessionContext();
  const router = useRouter();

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
        <h1 className="text-3xl font-bold">Welcome!</h1>
        <p>You are successfully logged in.</p>
        <div className="mt-4">
          <p className="text-sm">Your user ID is:</p>
          <code className="bg-gray-200 dark:bg-gray-800 font-mono font-semibold px-2 py-1 rounded text-sm">
            {session.userId}
          </code>
        </div>
        <button
          onClick={onLogout}
          className="mt-6 rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 font-medium h-10 px-5"
        >
          Logout
        </button>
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
