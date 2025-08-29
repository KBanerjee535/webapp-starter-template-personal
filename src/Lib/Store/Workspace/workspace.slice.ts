import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { CurrentUserWorkspace, Order, WorkspaceOrderByField } from 'gql/graphql';
import { appStore } from 'Lib/appStore';

const store = appStore.get();

interface FilterState {
  filters: Array<{ id: number; value: string | null }>;
  authorId: string | null;
  fromStash: boolean;
  orderByField: null | WorkspaceOrderByField;
  searchTitle: string;
  orderBy: Order | null;
  filterCount: number;
}

interface WorkspaceState {
  workspaceList: CurrentUserWorkspace[];
  currentWorkspace: CurrentUserWorkspace | null;
  workspaceFilters: FilterState;
}

const initialState: WorkspaceState = {
  workspaceList: store.currentUser?.workspace || [],
  currentWorkspace: store.selectedWorkSpace || null,
  workspaceFilters: {
    filters: [{ id: 1, value: null }],
    authorId: null,
    fromStash: false,
    orderByField: null,
    searchTitle: '',
    orderBy: null,
    filterCount: 0,
  },
};

const workspace = createSlice({
  name: 'workspaces',
  initialState,
  reducers: {
    setCurrentWorkSpace: (state, action: PayloadAction<CurrentUserWorkspace>) => {
      const localStore = appStore.get();
      localStore.selectedWorkSpace = action.payload;
      state.currentWorkspace = action.payload;
      appStore.set(localStore);
    },
    setWorkspacesList(state, action: PayloadAction<CurrentUserWorkspace[]>) {
      const store = appStore.get();
      appStore.set(store);
      state.workspaceList = action.payload;
    },
    addworkspace(state, action: PayloadAction<CurrentUserWorkspace>) {
      state.workspaceList = [action.payload, ...state.workspaceList];
    },
    updateWorkspace(state, action: PayloadAction<CurrentUserWorkspace>) {
      state.workspaceList = [action.payload, ...state.workspaceList.filter((workspace) => workspace.id !== action.payload.id)];
    },
    deleteWorkspace(state, action: PayloadAction<{ workspaceId: string }>) {
      state.workspaceList = state.workspaceList.filter((workspace) => workspace.id !== action.payload.workspaceId);
      const localStore = appStore.get();
      if (state.workspaceList.length > 0) {
        state.currentWorkspace = state.workspaceList[0];
        localStore.selectedWorkSpace = state.workspaceList[0];
      } else {
        state.currentWorkspace = initialState.currentWorkspace;
        localStore.selectedWorkSpace = null;
      }
      appStore.set(localStore);
    },
    setFilters(state, action: PayloadAction<Array<{ id: number; value: string | null }>>) {
      state.workspaceFilters.filters = action.payload;
    },
    addFilter(state) {
      const newId = state.workspaceFilters.filters.length + 1;
      state.workspaceFilters.filters.push({ id: newId, value: null });
    },
    updateFilterValue(state, action: PayloadAction<{ id: number; value: string | null }>) {
      const { id, value } = action.payload;
      const filter = state.workspaceFilters.filters.find((f) => f.id === id);
      if (filter) {
        filter.value = value;
      }
    },
    removeFilter(state, action: PayloadAction<number>) {
      state.workspaceFilters.filters = state.workspaceFilters.filters.filter((f) => f.id !== action.payload);
    },
    setAuthorId(state, action: PayloadAction<string | null>) {
      state.workspaceFilters.authorId = action.payload;
    },
    setFromStash(state, action: PayloadAction<boolean>) {
      state.workspaceFilters.fromStash = action.payload;
    },
    setOrderByField(state, action: PayloadAction<null | WorkspaceOrderByField>) {
      state.workspaceFilters.orderByField = action.payload;
    },
    setOrderBy(state, action: PayloadAction<Order | null>) {
      state.workspaceFilters.orderBy = action.payload;
    },
    setSearchTitle(state, action: PayloadAction<string>) {
      state.workspaceFilters.searchTitle = action.payload;
    },
    setFilterCount(state, action: PayloadAction<number>) {
      state.workspaceFilters.filterCount = action.payload;
    },
    resetFilter(state, action: PayloadAction<keyof FilterState | undefined>) {
      if (action.payload) {
        const key = action.payload;
        if (key === 'filters') state.workspaceFilters.filters = initialState.workspaceFilters.filters;
        if (key === 'authorId') state.workspaceFilters.authorId = initialState.workspaceFilters.authorId;
        if (key === 'fromStash') state.workspaceFilters.fromStash = initialState.workspaceFilters.fromStash;
        if (key === 'orderByField') state.workspaceFilters.orderByField = initialState.workspaceFilters.orderByField;
        if (key === 'orderBy') state.workspaceFilters.orderBy = initialState.workspaceFilters.orderBy;
        if (key === 'searchTitle') state.workspaceFilters.searchTitle = initialState.workspaceFilters.searchTitle;
      } else {
        Object.assign(state.workspaceFilters, initialState.workspaceFilters);
      }
    },
    workspaceLogout(state) {
      state.currentWorkspace = null;
      state.workspaceFilters = initialState.workspaceFilters;
      state.workspaceList = [];
    },
  },
});

export const {
  setCurrentWorkSpace,
  setWorkspacesList,
  addworkspace,
  deleteWorkspace,
  updateWorkspace,
  setFilters,
  addFilter,
  updateFilterValue,
  removeFilter,
  setAuthorId,
  setFromStash,
  resetFilter,
  setSearchTitle,
  setOrderByField,
  setOrderBy,
  setFilterCount,
  workspaceLogout,
} = workspace.actions;
export default workspace.reducer;
