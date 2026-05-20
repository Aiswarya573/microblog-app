import React, { useState } from 'react';

function App() {
  const [users] = useState([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
  ]);

  const [currentUser] = useState('You');
  const [post, setPost] = useState('');
  const [posts, setPosts] = useState([]);
  const [following, setFollowing] = useState([]);

  const createPost = () => {
    if (post.trim() === '') return;

    const newPost = {
      id: Date.now(),
      author: currentUser,
      content: post
    };

    setPosts([newPost, ...posts]);
    setPost('');
  };

  const toggleFollow = (userName) => {
    if (following.includes(userName)) {
      setFollowing(following.filter((name) => name !== userName));
    } else {
      setFollowing([...following, userName]);
    }
  };

  const visiblePosts = posts.filter(
    (p) => p.author === currentUser || following.includes(p.author)
  );

  return (
    <div className="app">
      <h1>Mini Twitter</h1>

      <div className="post-box">
        <textarea
          placeholder="What's happening?"
          value={post}
          onChange={(e) => setPost(e.target.value)}
        />
        <button onClick={createPost}>Post</button>
      </div>

      <div className="users-section">
        <h2>People to Follow</h2>
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <span>{user.name}</span>
            <button onClick={() => toggleFollow(user.name)}>
              {following.includes(user.name) ? 'Unfollow' : 'Follow'}
            </button>
          </div>
        ))}
      </div>

      <div className="feed">
        <h2>Your Feed</h2>
        {visiblePosts.length === 0 ? (
          <p>No posts yet.</p>
        ) : (
          visiblePosts.map((post) => (
            <div key={post.id} className="post-card">
              <h3>{post.author}</h3>
              <p>{post.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;