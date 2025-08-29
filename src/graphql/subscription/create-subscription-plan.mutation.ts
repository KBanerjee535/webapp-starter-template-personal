import { graphql } from 'gql';

export const CREATE_SUBSCRIPTION_PLAN = graphql(`
  mutation CreateSubscriptionPlan($input: CreateSubscriptionPlanInput!) {
    createSubscriptionPlan(input: $input) {
      id
      message
    }
  }
`);
