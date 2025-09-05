import Session from 'supertokens-auth-react/recipe/session';
import EmailPassword from 'supertokens-auth-react/recipe/emailpassword';
import ThirdParty, {
  Github,
  Google,
} from 'supertokens-auth-react/recipe/thirdparty';
import WebAuthn from 'supertokens-auth-react/recipe/webauthn';
import { SuperTokensConfig } from 'supertokens-auth-react';
import { appInfo } from './app.info';
import singUpFeature from './signUp.feature';
// import EmailVerification from "supertokens-auth-react/recipe/emailverification";

export const frontendConfig: SuperTokensConfig = {
  appInfo,
  useShadowDom: false,
  recipeList: [
    EmailPassword.init({
      signInAndUpFeature: {
        signUpForm: singUpFeature,
      },
    }),
    ThirdParty.init({
      signInAndUpFeature: {
        providers: [Google.init(), Github.init()],
      },
    }),
    //EmailVerification.init(/*{mode: "REQUIRED"}*/),
    WebAuthn.init(),
    Session.init(),
  ],
};
