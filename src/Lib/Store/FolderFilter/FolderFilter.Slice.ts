import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { FolderOrderByField, Order } from 'gql/graphql';

interface FolderFilterSlice {
  filters: Array<{ id: number; value: string | null }>;
  fromStash: boolean;
  orderByField: FolderOrderByField | null;
  sortByField: FolderOrderByField | null;
  orderBy: Order | null;
  filterCount: number;
  searchTitle: string;
}

const initialState: FolderFilterSlice = {
  filters: [{ id: 1, value: null }],
  fromStash: false,
  orderByField: null,
  sortByField: null,
  orderBy: null,
  filterCount: 0,
  searchTitle: '',
};

const folderFilterSLice = createSlice({
  name: 'folderFilter',
  initialState,
  reducers: {
    setFolderFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.filters = action.payload;
    },
    addFolderFilter(state) {
      const newId = state.filters.length + 1;
      state.filters.push({ id: newId, value: null });
    },
    updateFolderFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removeFolderFilter(state, action: PayloadAction<number>) {
      state.filters = state.filters.filter((f) => f.id !== action.payload);
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.fromStash = action.payload;
    },
    setSortByField(state, action: PayloadAction<FolderOrderByField | null>) {
      state.sortByField = action.payload;
    },
    setOrderByField(state, action: PayloadAction<FolderOrderByField | null>) {
      state.orderByField = action.payload;
    },
    setOrderBy(state, action: PayloadAction<Order | null>) {
      state.orderBy = action.payload;
    },
    setFilterCount(state, action: PayloadAction<number>) {
      state.filterCount = action.payload;
    },
    setSearchTitle(state, action: PayloadAction<string>) {
      state.searchTitle = action.payload;
    },
    resetFolderFilter(state, action: PayloadAction<keyof FolderFilterSlice | undefined>) {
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
    folderFilterLogout(state) {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setFolderFilters,
  addFolderFilter,
  updateFolderFilterValue,
  removeFolderFilter,
  setFromStash,
  resetFolderFilter,
  setSortByField,
  setOrderByField,
  setOrderBy,
  setFilterCount,
  folderFilterLogout,
  setSearchTitle,
} = folderFilterSLice.actions;

export default folderFilterSLice.reducer;
