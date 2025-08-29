import { graphql } from 'gql';

export const CREATE_FEEDBACK = graphql(`
  mutation CreateFeedback($createFeedbackInput: CreateFeedbackInput!) {
    createFeedback(createFeedbackInput: $createFeedbackInput) {
      id
      message
    }
  }
`);
