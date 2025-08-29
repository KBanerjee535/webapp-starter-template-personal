import { graphql } from 'gql';

export const SEND_INVITATION = graphql(`
  mutation SendInvitation($sendInvitationInput: SendInvitationInput!) {
    sendInvitation(sendInvitationInput: $sendInvitationInput) {
      success
    }
  }
`);
