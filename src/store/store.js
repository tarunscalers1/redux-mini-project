import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import usersReducer from '../features/users/usersSlice';
import postsReducer from '../features/posts/postsSlice';
import { watchFetchPosts } from '../features/posts/postsSaga';


const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    users: usersReducer,
    posts: postsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: true }).concat(sagaMiddleware), 
});


sagaMiddleware.run(watchFetchPosts);

export default store;