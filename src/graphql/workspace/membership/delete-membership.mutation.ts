import { graphql } from 'gql';

export const DELETE_MEMBERSHIP = graphql(`
  mutation DeleteMembership($membershipDeleteInput: MembershipDeleteInput) {
    deleteMembership(membershipDeleteInput: $membershipDeleteInput)
  }
`);
