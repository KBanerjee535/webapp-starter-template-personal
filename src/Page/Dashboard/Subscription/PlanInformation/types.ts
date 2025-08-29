import { SubscriptionFeature } from 'gql/graphql';

export type ColumnKeys = 'title' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'action' | 'feature' | 'description' | 'enabled';

export enum NonFilterableColumn {
  TITLE = 'title',
  ACTION = 'action',
}

export type columnType = {
  title: string;
  description: string;
  feature: SubscriptionFeature;
  enabled: boolean;
  id?: string;
  planId?: string;
};
