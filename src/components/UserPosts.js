import React, { useEffect, useReducer, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchPostsRequest } from '../features/posts/postsSlice';


const UserPosts = () => {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.posts);
  const [searchParams] = useSearchParams();
  const userId = searchParams.get('userId');

  const initialState = { title: '', body: '' };
  const reducer = (state, action) => {
    switch (action.type) {
      case 'UPDATE_TITLE': return { ...state, title: action.payload };
      case 'UPDATE_BODY': return { ...state, body: action.payload };
      case 'RESET': return initialState;
      default: return state;
    }
  };
  const [formState, formDispatch] = useReducer(reducer, initialState);

  
  const handleFetchPosts = useCallback(() => {
    if (userId) {
        dispatch(fetchPostsRequest(userId));
    }
  }, [dispatch, userId]);

  useEffect(() => {
    handleFetchPosts();
  }, [handleFetchPosts]);

  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Mock post added:', formState);
    formDispatch({ type: 'RESET' });
  };

  if (!userId) return <p>No user selected.</p>;
  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Posts for User {userId}</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
      <h3>Add Mock Post (Local State Demo)</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={formState.title}
          onChange={(e) => formDispatch({ type: 'UPDATE_TITLE', payload: e.target.value })}
        />
        <textarea
          placeholder="Body"
          value={formState.body}
          onChange={(e) => formDispatch({ type: 'UPDATE_BODY', payload: e.target.value })}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default UserPosts;