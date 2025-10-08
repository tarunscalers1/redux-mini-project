import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserList from './components/UserList';
import UserPosts from './components/UserPosts';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/posts" element={<UserPosts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;