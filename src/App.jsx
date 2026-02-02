import React, { useState } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';

import { usePosts } from './hooks/usePosts';
import BlogPostList from './components/BlogPostList/BlogPostList';
import CreatePostPage from './pages/CreatePostPage';
import EditPostPage from './pages/EditPostPage';
import AboutPage from './pages/AboutPage';
import Layout from './components/Layout/Layout';
import ConfirmationDialog from './components/ConfirmationDialog/ConfirmationDialog';
import PostPage from './pages/PostPage';

const App = () => {
  const { posts, addPost, updatePost, deletePost } = usePosts();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleDeleteRequest = (post) => {
    setPostToDelete(post);
    setDialogOpen(true);
  };

  const confirmDelete = () => {
    if (postToDelete) {
      deletePost(postToDelete.id);
      setPostToDelete(null);
      setDialogOpen(false);
      navigate('/');
    }
  };

  return (
    <Layout onSearch={handleSearch}>
      <Routes>
        <Route path="/" element={<BlogPostList posts={posts} searchQuery={searchQuery} />} />
        <Route
          path="/posts/:id"
          element={<PostPageWrapper posts={posts} onDelete={handleDeleteRequest} />}
        />
        <Route path="/create" element={<CreatePostPage onSubmit={addPost} />} />
        <Route
          path="/edit/:id"
          element={<EditPostPage posts={posts} onUpdate={updatePost} />}
        />
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <ConfirmationDialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={confirmDelete}
      />
    </Layout>
  );
};

const PostPageWrapper = ({ posts, onDelete }) => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return <p style={{ textAlign: 'center', marginTop: '50px' }}>Blog post not found.</p>;
  }

  return (
    <PostPage post={post} onDelete={() => onDelete(post)} />
  );
};

export default App;
