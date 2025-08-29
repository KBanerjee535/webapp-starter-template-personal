import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { Order, OrderByField } from 'gql/graphql';

interface PostFilterState {
  filters: Array<{ id: number; value: string | null }>;
  authorId: string | null;
  fromStash: boolean;
  filterByField: OrderByField | null;
  sortByField: OrderByField | null;
  searchTitle: string;
  orderBy: Order | null;
  filterCount: number;
}

const initialState: PostFilterState = {
  filters: [{ id: 1, value: null }],
  authorId: null,
  fromStash: false,
  filterByField: null,
  sortByField: null,
  searchTitle: '',
  orderBy: null,
  filterCount: 0,
};

const postFilterSlice = createSlice({
  name: 'postFilter',
  initialState,
  reducers: {
    setPostFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.filters = action.payload;
    },
    addPostFilter(state) {
      const newId = state.filters.length + 1;
      state.filters.push({ id: newId, value: null });
    },
    updatePostFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removePostFilter(state, action: PayloadAction<number>) {
      state.filters = state.filters.filter((f) => f.id !== action.payload);
    },
    setAuthorId(state, action: PayloadAction<string | null>) {
      state.authorId = action.payload;
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.fromStash = action.payload;
    },
    setSortByField(state, action: PayloadAction<OrderByField | null>) {
      state.sortByField = action.payload;
    },
    setFilterByField(state, action: PayloadAction<OrderByField | null>) {
      state.filterByField = action.payload;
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
    resetPostFilter(state, action: PayloadAction<keyof PostFilterState | undefined>) {
      if (action.payload) {
        const key = action.payload;

        if (key === 'filters') state.filters = initialState.filters;
        if (key === 'authorId') state.authorId = initialState.authorId;
        if (key === 'fromStash') state.fromStash = initialState.fromStash;
        if (key === 'filterByField') state.filterByField = initialState.filterByField;
        if (key === 'orderBy') state.orderBy = initialState.orderBy;
        if (key === 'searchTitle') state.searchTitle = initialState.searchTitle;
      } else {
        Object.assign(state, initialState);
      }
    },
    postFilterLogout(state) {
      Object.assign(state, initialState); // reset state
    },
  },
});

export const {
  setPostFilters,
  addPostFilter,
  updatePostFilterValue,
  removePostFilter,
  setAuthorId,
  setFromStash,
  resetPostFilter,
  setSearchTitle,
  setSortByField,
  setFilterByField,
  setOrderBy,
  setFilterCount,
  postFilterLogout,
} = postFilterSlice.actions;

export default postFilterSlice.reducer;
