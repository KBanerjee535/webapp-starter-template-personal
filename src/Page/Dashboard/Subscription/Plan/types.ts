export type ColumnKeys =
  | 'name'
  | 'createdAt'
  | 'updatedAt'
  | 'deletedAt'
  | 'action'
  | 'price'
  | 'description'
  | 'durationDays'
  | 'isActive';

export enum NonFilterableColumn {
  NAME = 'name',
  PRICE = 'price',
  ACTION = 'action',
}

export type addSubscriptionPlanSchemaType = {
  name: string;
  description: string;
  durationDays: number;
  price: number;
  currency: string;
  isActive: boolean;
  id?: string;
};

export enum CurrencyValues {
  DOLLAR = 'USD',
  RUPEE = 'Rs',
}
