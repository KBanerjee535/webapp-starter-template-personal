import { graphql } from 'gql';

export const UPDATE_APP_SETTINGS = graphql(`
  mutation UpdateSettings($updateSettingsInput: UpdateSettingsInput!) {
    updateSettings(updateSettingsInput: $updateSettingsInput) {
      success
      message
    }
  }
`);
