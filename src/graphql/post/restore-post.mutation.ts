import { graphql } from 'gql';

export const RESTORE_POST = graphql(`
  mutation Restore($postRestoreInput: PostRestoreInput) {
    restore(postRestoreInput: $postRestoreInput)
  }
`);
