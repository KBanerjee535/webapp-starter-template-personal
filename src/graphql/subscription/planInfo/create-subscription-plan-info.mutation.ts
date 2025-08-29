import { graphql } from 'gql';

export const CREATE_SUBSCRIPTION_PLAN_INFO = graphql(`
  mutation CreatePlanInfo($input: CreatePlanInfoInput!) {
    createPlanInfo(input: $input) {
      id
      message
    }
  }
`);
