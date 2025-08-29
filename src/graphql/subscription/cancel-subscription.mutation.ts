import { graphql } from 'gql';

export const CANCEL_SUSBCRIPTION = graphql(`
  mutation CancelSubscription($planId: String!) {
    cancelSubscription(planId: $planId) {
      success
      message
    }
  }
`);
