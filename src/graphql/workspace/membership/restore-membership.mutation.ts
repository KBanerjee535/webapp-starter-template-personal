import { graphql } from 'gql';

export const RESTORE_MEMBERSHIP = graphql(`
  mutation RestoreMembership($membershipDeleteInput: MemberShipRestoreInput) {
    restoreMembership(membershipDeleteInput: $membershipDeleteInput)
  }
`);
