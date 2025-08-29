import { graphql } from 'gql';

export const ASSIGN_ROLE = graphql(`
  mutation AssignRole($assignRoleInput: AssignRoleInput!) {
    assignRole(assignRoleInput: $assignRoleInput) {
      success
    }
  }
`);
