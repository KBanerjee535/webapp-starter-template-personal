import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { MediaOrderByField, Order } from 'gql/graphql';

interface MediaFilterState {
  filters: Array<{ id: number; value: string | null }>;
  fromStash: boolean;
  orderByField: MediaOrderByField | null;
  sortByField: MediaOrderByField | null;
  orderBy: Order | null;
  filterCount: number;
}

const initialState: MediaFilterState = {
  filters: [{ id: 1, value: null }],
  fromStash: false,
  orderByField: null,
  sortByField: null,
  orderBy: null,
  filterCount: 0,
};

const mediaFilterSlice = createSlice({
  name: 'mediaFilter',
  initialState,
  reducers: {
    setMediaFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.filters = action.payload;
    },
    addMediaFilter(state) {
      const newId = state.filters.length + 1;
      state.filters.push({ id: newId, value: null });
    },
    updateMediaFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removeMediaFilter(state, action: PayloadAction<number>) {
      state.filters = state.filters.filter((f) => f.id !== action.payload);
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.fromStash = action.payload;
    },
    setSortByField(state, action: PayloadAction<MediaOrderByField | null>) {
      state.sortByField = action.payload;
    },
    setOrderByField(state, action: PayloadAction<MediaOrderByField | null>) {
      state.orderByField = action.payload;
    },
    setOrderBy(state, action: PayloadAction<Order | null>) {
      state.orderBy = action.payload;
    },
    setFilterCount(state, action: PayloadAction<number>) {
      state.filterCount = action.payload;
    },
    resetMediaFilter(state, action: PayloadAction<keyof MediaFilterState | undefined>) {
      if (action.payload) {
        const key = action.payload;

        if (key === 'filters') state.filters = initialState.filters;
        if (key === 'fromStash') state.fromStash = initialState.fromStash;
        if (key === 'orderByField') state.orderByField = initialState.orderByField;
        if (key === 'orderBy') state.orderBy = initialState.orderBy;
      } else {
        Object.assign(state, initialState);
      }
    },
    mediaFilterLogout(state) {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setMediaFilters,
  addMediaFilter,
  updateMediaFilterValue,
  removeMediaFilter,
  setFromStash,
  resetMediaFilter,
  setSortByField,
  setOrderByField,
  setOrderBy,
  setFilterCount,
  mediaFilterLogout,
} = mediaFilterSlice.actions;

export default mediaFilterSlice.reducer;
