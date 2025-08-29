import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Order, SubscriptionPlanOrderByField } from 'gql/graphql';

interface FilterState {
  filters: Array<{ id: number; value: string | null }>;
  fromStash: boolean;
  orderBy: Order | null;
  orderByField: null | SubscriptionPlanOrderByField;
  filterCount: number;
  searchTitle: string;
}

interface SubscriptionState {
  subscriptionPlanFilter: FilterState;
}

const initialState: SubscriptionState = {
  subscriptionPlanFilter: {
    filters: [{ id: 1, value: null }],
    fromStash: false,
    orderByField: null,
    orderBy: null,
    filterCount: 0,
    searchTitle: '',
  },
};

const Subscription = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.subscriptionPlanFilter.filters = action.payload;
    },
    addFilter(state) {
      const newId = state.subscriptionPlanFilter.filters.length + 1;
      state.subscriptionPlanFilter.filters.push({ id: newId, value: null });
    },
    updateFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.subscriptionPlanFilter.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removeFilter(state, action: PayloadAction<number>) {
      state.subscriptionPlanFilter.filters = state.subscriptionPlanFilter.filters.filter((f) => f.id !== action.payload);
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.subscriptionPlanFilter.fromStash = action.payload;
    },
    setOrderByField(state, action: PayloadAction<null | SubscriptionPlanOrderByField>) {
      state.subscriptionPlanFilter.orderByField = action.payload;
    },
    setOrderBy(state, action: PayloadAction<Order | null>) {
      state.subscriptionPlanFilter.orderBy = action.payload;
    },
    setFilterCount(state, action: PayloadAction<number>) {
      state.subscriptionPlanFilter.filterCount = action.payload;
    },
    resetFilter(state, action: PayloadAction<keyof FilterState | undefined>) {
      if (action.payload) {
        const key = action.payload;
        if (key === 'filters') state.subscriptionPlanFilter.filters = initialState.subscriptionPlanFilter.filters;
        if (key === 'fromStash') state.subscriptionPlanFilter.fromStash = initialState.subscriptionPlanFilter.fromStash;
        if (key === 'orderByField') state.subscriptionPlanFilter.orderByField = initialState.subscriptionPlanFilter.orderByField;
        if (key === 'orderBy') state.subscriptionPlanFilter.orderBy = initialState.subscriptionPlanFilter.orderBy;
      } else {
        Object.assign(state.subscriptionPlanFilter, initialState.subscriptionPlanFilter);
      }
    },
    setSearchTitle(state, action: PayloadAction<string>) {
      state.subscriptionPlanFilter.searchTitle = action.payload;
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
} = Subscription.actions;
export default Subscription.reducer;
