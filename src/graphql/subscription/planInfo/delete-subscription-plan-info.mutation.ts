import { graphql } from 'gql';

export const DELETE_SUBSCRIPTION_PLAN_INFO = graphql(`
  mutation DeletePlanInfo($deletePlanInfoInput: DeletePlanInfoInput!) {
    deletePlanInfo(deletePlanInfoInput: $deletePlanInfoInput) {
      success
      message
    }
  }
`);
