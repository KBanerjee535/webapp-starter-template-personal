import { graphql } from 'gql';

export const GET_MEDIA_FILE = graphql(`
  query GetFile($getFileInput: GetFileInput) {
    getFile(getFileInput: $getFileInput) {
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
      resizeImages {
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
    }
  }
`);
