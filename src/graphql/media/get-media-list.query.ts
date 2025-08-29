import { graphql } from 'gql';

export const GET_MEDIA_LIST = graphql(`
  query ListMedia($listMediaInput: ListMediaInput) {
    listMedia(listMediaInput: $listMediaInput) {
      file {
        id
        name
        description
        size
        mimeType
        url
        folderId
        authorId
        createdAt
        updatedAt
        deletedAt
        workspaceId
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
