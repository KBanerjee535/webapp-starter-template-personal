import { graphql } from 'gql';

export const PLAN_INFO = graphql(`
  query PaymentInfo($planId: String!) {
    paymentInfo(planId: $planId) {
      planId
      planName
      duration
      currentSubscriptionRemainingAmount
      newSubscriptionAmount
      totalAmountToPay
      currency
      nextInstallmentDate
      extendedDays
      currentActivePlanId
    }
  }
`);
