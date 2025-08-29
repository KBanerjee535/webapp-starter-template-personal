import { graphql } from 'gql';

export const PASSWORD_RESET_MUTATION = graphql(`
  mutation RequestPasswordReset($passwordReset: PasswordResetRequestInput!) {
    requestPasswordReset(passwordReset: $passwordReset) {
      message
    }
  }
`);
