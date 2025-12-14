import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext.jsx';
import { postService } from '../services/postService.js';

const FeedContext = createContext(null);

export function FeedProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setPosts([]);
      return;
    }

    setLoading(true);
    postService
      .getFeed()
      .then((data) => setPosts(data.posts))
      .finally(() => setLoading(false));
  }, [isAuthenticated]);

  const value = useMemo(() => ({
    posts,
    loading,
    setPosts,
    prependPost: (post) => setPosts((current) => [post, ...current]),
    updatePost: (updatedPost) =>
      setPosts((current) => current.map((item) => (item.id === updatedPost.id ? updatedPost : item))),
  }), [posts, loading]);

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeed() {
  const context = useContext(FeedContext);
  if (!context) {
    throw new Error('useFeed must be used within a FeedProvider');
  }
  return context;
}
