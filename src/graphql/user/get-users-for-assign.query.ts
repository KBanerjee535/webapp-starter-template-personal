import { graphql } from 'gql';

export const GET_USERS_FOR_ASSIGN = graphql(`
  mutation GetUsersForAssign($assignRoleUserInput: GetUserForAssignInput!) {
    getUsersForAssign(assignRoleUserInput: $assignRoleUserInput) {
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
