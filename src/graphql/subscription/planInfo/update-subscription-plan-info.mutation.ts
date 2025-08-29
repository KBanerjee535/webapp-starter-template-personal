import { graphql } from 'gql';

export const UPDATE_SUBSCRIPTION_PLAN_INFO = graphql(`
  mutation UpdatePlanInfo($input: UpdatePlanInfoInput!) {
    updatePlanInfo(input: $input) {
      id
      message
    }
  }
`);
