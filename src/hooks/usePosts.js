import { useState, useEffect, useCallback } from 'react';
import { getPosts, savePosts, addPost as apiAddPost, updatePost as apiUpdatePost, deletePost as apiDeletePost } from '../api/storage';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const fetchedPosts = getPosts();
      setPosts(fetchedPosts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addPost = useCallback((post) => {
    try {
      const newPost = apiAddPost(post);
      setPosts((prev) => [...prev, newPost]);
      return newPost;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const updatePost = useCallback((id, updatedData) => {
    try {
      const updated = apiUpdatePost(id, updatedData);
      setPosts((prev) =>
        prev.map((post) => (post.id === id ? updated : post))
      );
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const deletePost = useCallback((id) => {
    try {
      apiDeletePost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  return {
    posts,
    loading,
    error,
    addPost,
    updatePost,
    deletePost,
  };
};
