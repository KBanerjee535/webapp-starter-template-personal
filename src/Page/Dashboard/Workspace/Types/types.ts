import { Order } from 'gql/graphql';
import { ReactNode } from 'react';

export type ColumnKeys = 'name' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'action';

export type OrderBy = 'DESC' | 'ASC';

export type SelectOption = {
  value: string;
  label: string;
};

export type AddEditWorkspaceForm = {
  name: string;
};

export type handleResetingFields = {
  orderBy: Order | null;
  icon: ReactNode;
  text: string;
};

export type MembershipSendInviteModalType = {
  opened: boolean;
  close: () => void;
  workspaceId: string;
  handleRefetch: () => void;
};
