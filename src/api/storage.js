/**
 * Storage API — centralized localStorage logic for posts and comments
 */

const LOCAL_STORAGE_KEY = 'my-blog-posts';
const COMMENTS_KEY = 'my-blog-comments';

const DEFAULT_POSTS = [
  {
    id: '1',
    title: 'Getting Started with React',
    summary: 'Learn the basics of React and build your first application.',
    content: '<p>This is a full guide on getting started with React.</p>',
    author: 'Jon Doe',
    date: '2026-02-02',
    url: '/posts/1',
  },
  {
    id: '2',
    title: 'CSS Grid vs. Flexbox',
    summary: 'A comparison of two powerful layout systems in CSS.',
    content: '<p>CSS Grid and Flexbox each have their strengths. Here\'s how to choose.</p>',
    author: 'Jon Doe',
    date: '2026-01-28',
    url: '/posts/2',
  },
  {
    id: '3',
    title: 'Accessibility in Web Development',
    summary: 'Tips for making your web applications more accessible.',
    content: '<p>Accessibility is essential for inclusivity. Follow these practices.</p>',
    author: 'Jon Doe',
    date: '2026-01-29',
    url: '/posts/3',
  },
];

export const getPosts = () => {
  const storedPosts = localStorage.getItem(LOCAL_STORAGE_KEY);
  return storedPosts ? JSON.parse(storedPosts) : DEFAULT_POSTS;
};

export const getPostById = (id) => {
  const posts = getPosts();
  return posts.find((post) => post.id === id);
};

export const savePosts = (posts) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posts));
};

export const addPost = (post) => {
  const posts = getPosts();
  const newId = (Math.max(...posts.map((p) => parseInt(p.id, 10))) + 1).toString();
  const newPost = {
    ...post,
    id: newId,
    url: `/posts/${newId}`,
    date: post.date || new Date().toISOString().split('T')[0],
  };
  posts.push(newPost);
  savePosts(posts);
  return newPost;
};

export const updatePost = (id, updatedData) => {
  const posts = getPosts();
  const updated = posts.map((post) =>
    post.id === id ? { ...post, ...updatedData } : post
  );
  savePosts(updated);
  return updated.find((p) => p.id === id);
};

export const deletePost = (id) => {
  const posts = getPosts();
  const filtered = posts.filter((post) => post.id !== id);
  savePosts(filtered);
};

export const getComments = (postId) => {
  const allComments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
  return allComments[postId] || [];
};

export const addComment = (postId, comment) => {
  const allComments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
  if (!allComments[postId]) {
    allComments[postId] = [];
  }
  const newComment = {
    id: `${postId}-${Date.now()}`,
    ...comment,
    createdAt: new Date().toISOString(),
  };
  allComments[postId].push(newComment);
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(allComments));
  return newComment;
};

export const deleteComment = (postId, commentId) => {
  const allComments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}');
  if (allComments[postId]) {
    allComments[postId] = allComments[postId].filter((c) => c.id !== commentId);
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(allComments));
  }
};
