import { graphql } from 'gql';

export const SUBSCRIPTION_PLAN_INFO = graphql(`
  query ListPlanInfo($listPlanInfoInput: ListPlanInfoInput!) {
    listPlanInfo(listPlanInfoInput: $listPlanInfoInput) {
      planInfoList {
        id
        title
        description
        feature
        order
        enabled
        planId
        createdAt
        updatedAt
        deletedAt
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
