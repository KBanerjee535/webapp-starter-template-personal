import { graphql } from 'gql';

export const GET_USERS_LIST = graphql(`
  query GetUsers($getUsersInput: GetUsersInput) {
    getUsers(getUsersInput: $getUsersInput) {
      email
      name
      id
    }
  }
`);
