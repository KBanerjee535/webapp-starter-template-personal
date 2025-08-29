import { graphql } from 'gql';

export const SUBSCRIPTION_PLAN_LIST = graphql(`
  query ListSubscriptionPlan($listSubscriptionPlanInput: ListSubscriptionPlanInput!) {
    listSubscriptionPlan(listSubscriptionPlanInput: $listSubscriptionPlanInput) {
      subscriptionPlans {
        id
        name
        description
        price
        currency
        durationDays
        isActive
        createdAt
        updatedAt
        deletedAt
        isActivatedForUser
      }
      pagination {
        totalPage
        currentPage
        perPage
        totalRows
      }
    }
  }
`);
