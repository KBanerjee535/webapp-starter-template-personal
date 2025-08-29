import { graphql } from 'gql';

export const GET_ASSIGNED_USER_LIST = graphql(`
  mutation GetAssignUsers($assignRoleUserInput: AssignRoleUserInput!) {
    getAssignUsers(assignRoleUserInput: $assignRoleUserInput) {
      users {
        id
        name
        email
      }
      pagination {
        totalPage
        currentPage
        perPage
        totalRows
      }
    }
  }
`);
