import React, { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from '../features/users/usersSlice';
import { Link } from 'react-router-dom';

const UserList = () => {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.users);
  
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null); 

  useEffect(() => {
    dispatch(fetchUsers()); 
    searchInputRef.current.focus(); 
  }, [dispatch]);

  
  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  
  const filteredUsers = useMemo(() => {
    return users.filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [users, searchTerm]);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>User List</h2>
      <input
        ref={searchInputRef}
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={handleSearch}
      />
      <ul>
        {filteredUsers.map(user => (
          <li key={user.id}>
            {user.name} - <Link to={`/posts?userId=${user.id}`}>View Posts</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;