import { graphql } from 'gql';

export const GET_SETTINGS_LIST = graphql(`
  query GetSettings {
    getSettings {
      emailMethod
      settings {
        appType
        appTypeGroup {
          group
          settings {
            id
            key
            value
            description
            group
            configDataType
            appType
            isSecret
            emailMethod
          }
        }
      }
    }
  }
`);
