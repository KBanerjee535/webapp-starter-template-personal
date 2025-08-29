import { graphql } from 'gql';

export const LIST_WORKSPACE = graphql(`
  query ListWorkSpace($listWorkspaceInput: ListWorkSpaceInput) {
    listWorkSpace(listWorkspaceInput: $listWorkspaceInput) {
      workspace {
        name
        id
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
