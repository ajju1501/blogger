import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  getPosts,
  savePosts,
  getPostById,
  addPost,
  updatePost,
  deletePost,
  getComments,
  addComment,
  deleteComment,
} from '../src/api/storage';

describe('Storage API', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('Posts', () => {
    it('should get default posts when storage is empty', () => {
      const posts = getPosts();
      expect(posts.length).toBeGreaterThan(0);
      expect(posts[0]).toHaveProperty('title');
    });

    it('should save and retrieve posts', () => {
      const testPosts = [
        { id: '1', title: 'Test', author: 'Author', content: 'Content', date: '2023-01-01' },
      ];
      savePosts(testPosts);
      const retrieved = getPosts();
      expect(retrieved).toEqual(testPosts);
    });

    it('should get post by id', () => {
      const posts = getPosts();
      const firstPost = posts[0];
      const retrieved = getPostById(firstPost.id);
      expect(retrieved).toEqual(firstPost);
    });

    it('should return undefined for non-existent post id', () => {
      const retrieved = getPostById('999');
      expect(retrieved).toBeUndefined();
    });

    it('should add a new post', () => {
      const initialPosts = getPosts();
      const initialCount = initialPosts.length;

      const newPost = {
        title: 'New Post',
        content: 'New content here',
        author: 'Test Author',
        date: '2023-12-01',
        summary: 'Summary',
      };

      const added = addPost(newPost);
      expect(added).toHaveProperty('id');
      expect(added.title).toBe('New Post');

      const updated = getPosts();
      expect(updated.length).toBe(initialCount + 1);
    });

    it('should update a post', () => {
      const posts = getPosts();
      const postToUpdate = posts[0];

      const updated = updatePost(postToUpdate.id, { title: 'Updated Title' });
      expect(updated.title).toBe('Updated Title');

      const retrieved = getPostById(postToUpdate.id);
      expect(retrieved.title).toBe('Updated Title');
    });

    it('should delete a post', () => {
      const posts = getPosts();
      const postToDelete = posts[0];
      const initialCount = posts.length;

      deletePost(postToDelete.id);

      const updated = getPosts();
      expect(updated.length).toBe(initialCount - 1);
      expect(getPostById(postToDelete.id)).toBeUndefined();
    });
  });

  describe('Comments', () => {
    it('should return empty array for non-existent post comments', () => {
      const comments = getComments('999');
      expect(comments).toEqual([]);
    });

    it('should add a comment to a post', () => {
      const postId = '1';
      const comment = { name: 'Test User', text: 'Great post!' };

      const added = addComment(postId, comment);
      expect(added).toHaveProperty('id');
      expect(added.name).toBe('Test User');
      expect(added.text).toBe('Great post!');

      const retrieved = getComments(postId);
      expect(retrieved.length).toBe(1);
    });

    it('should retrieve comments for a post', () => {
      const postId = '1';
      const comment1 = { name: 'User 1', text: 'Comment 1' };
      const comment2 = { name: 'User 2', text: 'Comment 2' };

      addComment(postId, comment1);
      addComment(postId, comment2);

      const comments = getComments(postId);
      expect(comments.length).toBe(2);
      expect(comments[0].text).toBe('Comment 1');
      expect(comments[1].text).toBe('Comment 2');
    });

    it('should delete a comment', () => {
      const postId = '1';
      const comment = { name: 'User', text: 'Comment' };

      const added = addComment(postId, comment);
      let comments = getComments(postId);
      expect(comments.length).toBe(1);

      deleteComment(postId, added.id);
      comments = getComments(postId);
      expect(comments.length).toBe(0);
    });

    it('should keep comments separate by post', () => {
      const comment1 = { name: 'User 1', text: 'Post 1 comment' };
      const comment2 = { name: 'User 2', text: 'Post 2 comment' };

      addComment('1', comment1);
      addComment('2', comment2);

      const comments1 = getComments('1');
      const comments2 = getComments('2');

      expect(comments1.length).toBe(1);
      expect(comments2.length).toBe(1);
      expect(comments1[0].text).toBe('Post 1 comment');
      expect(comments2[0].text).toBe('Post 2 comment');
    });
  });
});
