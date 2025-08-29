import { graphql } from 'gql';

export const USER_PERMISSIONS = graphql(`
  query GetUserPermission {
    getUserPermission {
      privilege {
        group
        id
        type
        name
      }
      roles {
        id
        title
      }
    }
  }
`);
