import { useState, useEffect, useCallback } from 'react';
import { getComments, addComment as apiAddComment, deleteComment as apiDeleteComment } from '../api/storage';

export const useComments = (postId) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const fetchedComments = getComments(postId);
      setComments(fetchedComments);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  const addComment = useCallback((comment) => {
    try {
      const newComment = apiAddComment(postId, comment);
      setComments((prev) => [...prev, newComment]);
      return newComment;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [postId]);

  const deleteComment = useCallback((commentId) => {
    try {
      apiDeleteComment(postId, commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [postId]);

  return {
    comments,
    loading,
    error,
    addComment,
    deleteComment,
  };
};
