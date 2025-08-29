import { graphql } from 'gql';

export const UNASSIGN_ROLE = graphql(`
  mutation UnAssignRole($unAssignRoleInput: UnAssignRoleInput!) {
    unAssignRole(unAssignRoleInput: $unAssignRoleInput) {
      success
    }
  }
`);
