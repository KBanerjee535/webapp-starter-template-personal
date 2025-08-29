import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Order, RoleOrderByField } from 'gql/graphql';

interface RoleFilterState {
  filters: Array<{ id: number; value: string | null }>;
  fromStash: boolean;
  orderByField: RoleOrderByField | null;
  searchTitle: string;
  orderBy: Order | null;
  filterCount: number;
}

const initialState: RoleFilterState = {
  filters: [{ id: 1, value: null }],
  fromStash: false,
  orderByField: null,
  searchTitle: '',
  orderBy: null,
  filterCount: 0,
};

const roleListFilterSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.filters = action.payload;
    },
    addFilter(state) {
      const newId = state.filters.length + 1;
      state.filters.push({ id: newId, value: null });
    },
    updateFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removeFilter(state, action: PayloadAction<number>) {
      state.filters = state.filters.filter((f) => f.id !== action.payload);
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.fromStash = action.payload;
    },
    setOrderByField(state, action: PayloadAction<RoleOrderByField | null>) {
      state.orderByField = action.payload;
    },
    setOrderBy(state, action: PayloadAction<Order | null>) {
      state.orderBy = action.payload;
    },
    setSearchTitle(state, action: PayloadAction<string>) {
      state.searchTitle = action.payload;
    },
    setFilterCount(state, action: PayloadAction<number>) {
      state.filterCount = action.payload;
    },
    resetFilter(state, action: PayloadAction<keyof RoleFilterState | undefined>) {
      if (action.payload) {
        const key = action.payload;

        if (key === 'filters') state.filters = initialState.filters;
        if (key === 'fromStash') state.fromStash = initialState.fromStash;
        if (key === 'orderBy') state.orderBy = initialState.orderBy;
        if (key === 'searchTitle') state.searchTitle = initialState.searchTitle;
      } else {
        Object.assign(state, initialState);
      }
    },
    roleListFilterLogout(state) {
      Object.assign(state, initialState); // reset state
    },
  },
});

export const {
  setFilters,
  addFilter,
  updateFilterValue,
  removeFilter,
  setFromStash,
  resetFilter,
  setSearchTitle,
  setOrderByField,
  setOrderBy,
  setFilterCount,
  roleListFilterLogout,
} = roleListFilterSlice.actions;

export default roleListFilterSlice.reducer;
