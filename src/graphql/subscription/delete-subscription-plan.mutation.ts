import { graphql } from 'gql';

export const DELETE_SUBSCRIPTION_PLAN = graphql(`
  mutation DeletePlan($deletePlanInput: DeletePlanInput!) {
    deletePlan(deletePlanInput: $deletePlanInput) {
      success
      message
    }
  }
`);
