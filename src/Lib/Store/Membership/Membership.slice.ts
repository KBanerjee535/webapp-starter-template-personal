import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { MembershipListOrderByField, Order } from 'gql/graphql';

interface MembershipState {
  filters: Array<{ id: number; value: string | null }>;
  fromStash: boolean;
  search: string;
  orderBy: Order | null;
  filterCount: number;
  orderByField: MembershipListOrderByField | null;
}

const initialState: MembershipState = {
  filters: [{ id: 1, value: null }],
  fromStash: false,
  search: '',
  orderBy: null,
  filterCount: 0,
  orderByField: null,
};

const membership = createSlice({
  name: 'membership',
  initialState,
  reducers: {
    setMembershipFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.filters = action.payload;
    },
    addMembershipFilter(state) {
      const newId = state.filters.length + 1;
      state.filters.push({ id: newId, value: null });
    },
    updateMembershipFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removeMembershipFilter(state, action: PayloadAction<number>) {
      state.filters = state.filters.filter((f) => f.id !== action.payload);
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.fromStash = action.payload;
    },
    setOrderBy(state, action: PayloadAction<Order | null>) {
      state.orderBy = action.payload;
    },
    setOrderByField(state, action: PayloadAction<null | MembershipListOrderByField>) {
      state.orderByField = action.payload;
    },
    setSeachMembership(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setFilterCount(state, action: PayloadAction<number>) {
      state.filterCount = action.payload;
    },
    resetMembershipFilter(state, action: PayloadAction<keyof MembershipState | undefined>) {
      if (action.payload) {
        const key = action.payload;
        if (key === 'filters') state.filters = initialState.filters;
        if (key === 'fromStash') state.fromStash = initialState.fromStash;
        if (key === 'orderBy') state.orderBy = initialState.orderBy;
        if (key === 'search') state.search = initialState.search;
      } else {
        Object.assign(state, initialState);
      }
    },
    membershipLogout(state) {
      Object.assign(state, initialState); // reset state
    },
  },
});

export const {
  setMembershipFilters,
  addMembershipFilter,
  updateMembershipFilterValue,
  removeMembershipFilter,
  setFromStash,
  resetMembershipFilter,
  setSeachMembership,
  setOrderByField,
  setOrderBy,
  setFilterCount,
  membershipLogout,
} = membership.actions;

export default membership.reducer;
