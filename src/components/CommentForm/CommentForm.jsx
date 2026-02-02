import React, { useState } from 'react';
import { validateComment } from '../../utils/validation';
import './CommentForm.css';

const CommentForm = ({ onSubmit, isLoggedIn, userName }) => {
  const [name, setName] = useState(userName || '');
  const [text, setText] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const validation = await validateComment({ name: isLoggedIn ? userName : name, text });
      if (!validation.valid) {
        setErrors(validation.errors);
        setLoading(false);
        return;
      }

      const newComment = {
        name: isLoggedIn ? userName : name,
        date: new Date().toLocaleDateString(),
        text,
        avatar: null,
      };

      onSubmit(newComment);
      setText('');
      if (!isLoggedIn) setName('');
      setErrors({});
    } catch (err) {
      console.error('Comment submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit} aria-label="Add a comment">
      {!isLoggedIn && (
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="comment">Comment</label>
        <textarea
          id="comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading}
        />
        {errors.text && <span className="error">{errors.text}</span>}
      </div>

      <button type="submit" className="submit-button" disabled={loading}>
        {loading ? 'Posting...' : 'Post Comment'}
      </button>
    </form>
  );
};

export default CommentForm;
