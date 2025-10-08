import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import { fetchPostsRequest, fetchPostsSuccess, fetchPostsFailure } from './postsSlice';
import { getFromCache, setToCache } from '../../utils/cache';


function* fetchPostsSaga(action) {
  const userId = action.payload;
  const cacheKey = `posts_${userId}`;

  try {
   
    const cachedPosts = getFromCache(cacheKey);
    if (cachedPosts) {
      yield put(fetchPostsSuccess(cachedPosts));
      return;
    }

   
    const response = yield call(axios.get, `https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    const posts = response.data;

   
    setToCache(cacheKey, posts);

    yield put(fetchPostsSuccess(posts));
  } catch (error) {
    yield put(fetchPostsFailure(error.message));
  }
}

export function* watchFetchPosts() {
  yield takeLatest(fetchPostsRequest.type, fetchPostsSaga);
}