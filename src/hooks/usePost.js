import { useState, useEffect } from 'react';
import { getPostById } from '../api/storage';

export const usePost = (id) => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const fetchedPost = getPostById(id);
      if (!fetchedPost) {
        throw new Error('Post not found');
      }
      setPost(fetchedPost);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  return { post, loading, error };
};
