import { graphql } from 'gql';

export const UPDATE_PROFILE_DATA = graphql(`
  mutation UpdateProfile($updateProfileInput: UpdateProfileInput) {
    updateProfile(updateProfileInput: $updateProfileInput) {
      success
    }
  }
`);
