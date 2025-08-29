import { graphql } from 'gql';

export const DELETE_POST = graphql(`
  mutation DeletePost($postDeleteInput: PostDeleteInput) {
    deletePost(postDeleteInput: $postDeleteInput)
  }
`);
