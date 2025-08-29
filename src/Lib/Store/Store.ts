import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './rootsaga';
import userReducer from './User/User.Slice';
import helperSlice from './Helper/Helper.Slice';
import postFilterReducer from './PostFilter/PostFilter.Slice';
import mediaFilterReducer from './MediaFilter/MediaFilter.Slice';
import workspaceReducer from './Workspace/workspace.slice';
import membershipReducer from './Membership/Membership.slice';
import paramsReducer from './SelectMediaId/SelectMediaId.Slice';
import roleReducer from './Role/RoleListFilter.slice';
import assignedUsersRoleReducer from './Role/AssignedUserFilter.slice';
import subscriptionReducer from './Subscription/Subscription.slice';
import subscriptioInfoReducer from './Subscription/SubscriptionInfo.slice';
import filterReducer from './FolderFilter/FolderFilter.Slice'

const sagaMiddleware = createSagaMiddleware();
const middleware = [sagaMiddleware];

// const appStateStore = localStorage.getItem('app_state');
const appState: any = {};
// if (appStateStore) {
//   // appState = JSON.parse(appStateStore);
// }

export const store = configureStore({
  reducer: {
    user: userReducer,
    helper: helperSlice,
    postFilter: postFilterReducer,
    mediaFilter: mediaFilterReducer,
    folderFilter: filterReducer,
    workspace: workspaceReducer,
    membership: membershipReducer,
    role: roleReducer,
    assignedUsersList: assignedUsersRoleReducer,
    selectMediaId: paramsReducer,
    subscription: subscriptionReducer,
    subscriptionInfo: subscriptioInfoReducer,
  },
  preloadedState: appState,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(middleware),
});
sagaMiddleware.run(rootSaga);

function handleChange() {
  // const state = store.getState();
  // console.log('app state', state);
  // localStorage.setItem('app_state', JSON.stringify(state));
}

store.subscribe(handleChange);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
