import { graphql } from 'gql';

export const GET_PRIVILEGES = graphql(`
  query Role {
    listBasePrivilege {
      privilege {
        name
        group
        id
        type
        createdAt
        updatedAt
        deletedAt
      }
    }
  }
`);
