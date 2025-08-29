import { graphql } from 'gql';

export const VERIFY_INVITATION = graphql(`
  mutation AcceptInvitation($acceptInvitationInput: AcceptInvitationInput!) {
    acceptInvitation(acceptInvitationInput: $acceptInvitationInput)
  }
`);
