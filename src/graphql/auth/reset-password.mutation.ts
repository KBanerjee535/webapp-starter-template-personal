import { graphql } from 'gql';

export const RESET_PASSWORD_MUTATION = graphql(`
  mutation ResetPassword($resetPassword: PasswordResetInput!) {
    resetPassword(resetPassword: $resetPassword) {
      message
    }
  }
`);
