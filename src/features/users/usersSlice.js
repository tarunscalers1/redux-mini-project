import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getFromCache, setToCache } from '../../utils/cache';


export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const cacheKey = 'users';
  const cachedUsers = getFromCache(cacheKey);
  if (cachedUsers) {
    return cachedUsers;
  }
  const response = await axios.get('https://jsonplaceholder.typicode.com/users');
  const users = response.data;
  setToCache(cacheKey, users);
  return users;
});


const usersSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default usersSlice.reducer;