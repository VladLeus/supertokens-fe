import { useEffect, useState } from 'react';
import { useSessionContext } from 'supertokens-auth-react/recipe/session';

export interface UserProfileDto {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  age?: string;
  roles: string[];
}

export function useUserProfile() {
  const session = useSessionContext();
  const [userProfile, setUserProfile] = useState<UserProfileDto | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUserProfile() {
      if (session.loading || !session.userId) {
        return;
      }

      setProfileLoading(true);
      setError(null);

      const profileData: UserProfileDto = await fetch(
        `${process.env.NEXT_PUBLIC_API_DOMAIN}/users/${session.userId}/profile`,
        {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
        .then(res => res.json())
        .catch(e =>
          setError(e instanceof Error ? e.message : 'Failed to load profile')
        );

      setUserProfile(profileData);
      setProfileLoading(false);
    }

    fetchUserProfile();
    // @ts-expect-error idk
  }, [session.loading, session.userId]);

  return { userProfile, profileLoading, error };
}
