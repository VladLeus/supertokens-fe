import { AppInfoUserInput } from 'supertokens-auth-react/lib/build/types';

export const appInfo: AppInfoUserInput = {
  appName: process.env.NEXT_PUBLIC_SUPERTOKENS_APP_NAME ?? '',
  apiDomain: process.env.NEXT_PUBLIC_API_DOMAIN ?? '',
  websiteDomain: process.env.NEXT_PUBLIC_WEB_DOMAIN ?? '',
  apiBasePath: '/auth',
  websiteBasePath: '/auth',
};
