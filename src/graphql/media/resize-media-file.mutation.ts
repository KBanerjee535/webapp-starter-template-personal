import { graphql } from 'gql';

export const RESIZE_MEDIA_FILE = graphql(`
  mutation ResizeFile($resizeFileInput: ResizeFileInput) {
    resizeFile(resizeFileInput: $resizeFileInput)
  }
`);
