import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { AssignedUserOrder, RoleOrderByField } from 'gql/graphql';

interface AssignedRoleFilterState {
  orderByField: RoleOrderByField | null;
  search: string;
  orderBy: AssignedUserOrder;
}

const initialState: AssignedRoleFilterState = {
  orderByField: null,
  search: '',
  orderBy: AssignedUserOrder.Asc,
};

const assignedUsersListFilter = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setOrderByField(state, action: PayloadAction<RoleOrderByField | null>) {
      state.orderByField = action.payload;
    },
    setOrderBy(state, action: PayloadAction<AssignedUserOrder>) {
      state.orderBy = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    assignedUserFilterLogout(state) {
      Object.assign(state, initialState); // reset state
    },
  },
});

export const { setSearch, setOrderByField, setOrderBy, assignedUserFilterLogout } = assignedUsersListFilter.actions;

export default assignedUsersListFilter.reducer;
