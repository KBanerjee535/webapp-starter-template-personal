import { store } from 'Lib/Store/Store';

export function findPermission(PrivilegeName: string, PrivilegeGroup: string): boolean {
  const state = store.getState();
  const privileges = state.user?.privileges ?? [];

  return privileges.some((privilege) => privilege.group === PrivilegeGroup && privilege.name === PrivilegeName);
}
