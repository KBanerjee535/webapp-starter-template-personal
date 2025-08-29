import { graphql } from 'gql';

export const CURRENT_USER_QUERY = graphql(`
  query CurrentUser {
    currentUser {
      email
      name
      id
      profileImage
      userType
      sessionCount
      workspace {
        id
        name
      }
      activeSubscription {
        id
        startDate
        endDate
        createdAt
        planName
        planId
        planType
      }
    }
  }
`);
