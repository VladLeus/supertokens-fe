import { SignUpFormFeatureUserInput } from 'supertokens-auth-react/lib/build/recipe/emailpassword/types';

export const singUpFeature: SignUpFormFeatureUserInput = {
  formFields: [
    {
      id: 'first_name',
      label: 'First Name',
      placeholder: 'First Name',
    },
    {
      id: 'last_name',
      label: 'Last Name',
      placeholder: 'Last Name',
    },
    {
      id: 'age',
      label: 'Age',
      placeholder: 'Age',
      validate: async value => {
        const age = Number(value);
        if (isNaN(age)) {
          return 'Age must be a number';
        }
        if (age <= 0) {
          return 'Age must be a positive number';
        }
        return undefined;
      },
    },
  ],
};

export default singUpFeature;
