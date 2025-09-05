'use client';

import React, { PropsWithChildren } from 'react';
import SuperTokens from 'supertokens-auth-react';
import { frontendConfig } from '@/app/supertokens/config/frontend';

if (typeof window !== 'undefined') {
  SuperTokens.init(frontendConfig);
}

export const SuperTokensProvider: React.FC<PropsWithChildren> = ({
  children,
}) => {
  return <>{children}</>;
};
