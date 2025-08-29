import { graphql } from 'gql';

export const UPDATE_SUBSCRIPTION_PLAN = graphql(`
  mutation UpdateSubscriptionPlan($input: UpdateSubscriptionPlanInput!) {
    updateSubscriptionPlan(input: $input) {
      id
      message
    }
  }
`);
