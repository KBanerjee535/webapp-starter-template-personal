import { graphql } from 'gql';

export const PURCHASE_SUBSCRIPTION_PLAN = graphql(`
  mutation PurchaseSubscriptionPlan($purchasePlanInput: PurchasePlanInput!) {
    purchaseSubscriptionPlan(purchasePlanInput: $purchasePlanInput) {
      transactionId
      amount
      currency
      prefill {
        name
        contact
      }
      message
    }
  }
`);
