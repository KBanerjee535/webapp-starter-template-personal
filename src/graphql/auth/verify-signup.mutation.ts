import { graphql } from 'gql';

export const VERIFY_SIGN_UP_MUTATION = graphql(`
  mutation VerifyEmail($verifyEmailInput: VerifyEmailInput!) {
    verifyEmail(verifyEmailInput: $verifyEmailInput) {
      token
      refreshToken
    }
  }
`);
