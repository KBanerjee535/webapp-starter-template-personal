import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Order, PlanInfoOrderByField } from 'gql/graphql';

interface FilterState {
  filters: Array<{ id: number; value: string | null }>;
  fromStash: boolean;
  orderBy: Order | null;
  orderByField: null | PlanInfoOrderByField;
  filterCount: number;
  searchTitle: string;
}

interface SubscriptionInfoState {
  subscriptionPlanInfoFilter: FilterState;
}

const initialState: SubscriptionInfoState = {
  subscriptionPlanInfoFilter: {
    filters: [{ id: 1, value: null }],
    fromStash: false,
    orderByField: null,
    orderBy: null,
    filterCount: 0,
    searchTitle: '',
  },
};

const SubscriptionInfo = createSlice({
  name: 'subscriptionInfo',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.subscriptionPlanInfoFilter.filters = action.payload;
    },
    addFilter(state) {
      const newId = state.subscriptionPlanInfoFilter.filters.length + 1;
      state.subscriptionPlanInfoFilter.filters.push({ id: newId, value: null });
    },
    updateFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.subscriptionPlanInfoFilter.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removeFilter(state, action: PayloadAction<number>) {
      state.subscriptionPlanInfoFilter.filters = state.subscriptionPlanInfoFilter.filters.filter((f) => f.id !== action.payload);
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.subscriptionPlanInfoFilter.fromStash = action.payload;
    },
    setOrderByField(state, action: PayloadAction<null | PlanInfoOrderByField>) {
      state.subscriptionPlanInfoFilter.orderByField = action.payload;
    },
    setOrderBy(state, action: PayloadAction<Order | null>) {
      state.subscriptionPlanInfoFilter.orderBy = action.payload;
    },
    setFilterCount(state, action: PayloadAction<number>) {
      state.subscriptionPlanInfoFilter.filterCount = action.payload;
    },
    resetFilter(state, action: PayloadAction<keyof FilterState | undefined>) {
      if (action.payload) {
        const key = action.payload;
        if (key === 'filters') state.subscriptionPlanInfoFilter.filters = initialState.subscriptionPlanInfoFilter.filters;
        if (key === 'fromStash') state.subscriptionPlanInfoFilter.fromStash = initialState.subscriptionPlanInfoFilter.fromStash;
        if (key === 'orderByField')
          state.subscriptionPlanInfoFilter.orderByField = initialState.subscriptionPlanInfoFilter.orderByField;
        if (key === 'orderBy') state.subscriptionPlanInfoFilter.orderBy = initialState.subscriptionPlanInfoFilter.orderBy;
      } else {
        Object.assign(state.subscriptionPlanInfoFilter, initialState.subscriptionPlanInfoFilter);
      }
    },
    setSearchTitle(state, action: PayloadAction<string>) {
      state.subscriptionPlanInfoFilter.searchTitle = action.payload;
    },
    // scraperLogout(state) {
    //   state.scraperFilter = initialState.scraperFilter;
    //   state.scraperLogsFilter = initialState.scraperLogsFilter;
    // },
  },
});

export const {
  setFilters,
  addFilter,
  updateFilterValue,
  removeFilter,
  setFromStash,
  resetFilter,
  setOrderByField,
  setOrderBy,
  setFilterCount,
  setSearchTitle,
} = SubscriptionInfo.actions;
export default SubscriptionInfo.reducer;
