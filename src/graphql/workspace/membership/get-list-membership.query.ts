import { graphql } from 'gql';

export const GET_LIST_MEMBERSHIP = graphql(`
  query ListMemberships($listMembershipsInput: ListMembershipInput!) {
    listMemberships(listMembershipsInput: $listMembershipsInput) {
      memberships {
        id
        workspaceId
        isOwner
        isAccepted
        user {
          id
          name
          email
        }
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
