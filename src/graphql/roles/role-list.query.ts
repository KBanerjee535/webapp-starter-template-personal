import { graphql } from 'gql';

export const ROLE_LIST_QUERY = graphql(`
  query RoleList($roleListInput: RoleListInput) {
    roleList(roleListInput: $roleListInput) {
      role {
        title
        type
        id
        description
        createdAt
        updatedAt
        deletedAt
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
