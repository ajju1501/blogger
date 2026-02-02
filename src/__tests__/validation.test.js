import { describe, it, expect, beforeEach } from 'vitest';
import { postValidationSchema, commentValidationSchema, validatePost, validateComment } from '../src/utils/validation';

describe('Validation Schemas', () => {
  describe('postValidationSchema', () => {
    it('should validate a valid post', async () => {
      const validPost = {
        title: 'Valid Post Title',
        content: 'This is valid content with enough characters',
        author: 'John Doe',
        date: '2023-01-01',
      };

      const result = await postValidationSchema.validate(validPost);
      expect(result).toBeDefined();
    });

    it('should fail validation with missing title', async () => {
      const invalidPost = {
        title: '',
        content: 'Valid content here',
        author: 'John',
        date: '2023-01-01',
      };

      try {
        await postValidationSchema.validate(invalidPost);
        expect.fail('Should have thrown validation error');
      } catch (err) {
        expect(err.message).toContain('Title is required');
      }
    });

    it('should fail validation with short content', async () => {
      const invalidPost = {
        title: 'Title',
        content: 'short',
        author: 'John',
        date: '2023-01-01',
      };

      try {
        await postValidationSchema.validate(invalidPost);
        expect.fail('Should have thrown validation error');
      } catch (err) {
        expect(err.message).toContain('at least 10 characters');
      }
    });
  });

  describe('commentValidationSchema', () => {
    it('should validate a valid comment', async () => {
      const validComment = {
        name: 'Jane Doe',
        text: 'This is a valid comment with sufficient length.',
      };

      const result = await commentValidationSchema.validate(validComment);
      expect(result).toBeDefined();
    });

    it('should fail validation with missing name', async () => {
      const invalidComment = {
        name: '',
        text: 'Valid comment text',
      };

      try {
        await commentValidationSchema.validate(invalidComment);
        expect.fail('Should have thrown validation error');
      } catch (err) {
        expect(err.message).toContain('Name is required');
      }
    });

    it('should fail validation with empty text', async () => {
      const invalidComment = {
        name: 'Jane',
        text: '',
      };

      try {
        await commentValidationSchema.validate(invalidComment);
        expect.fail('Should have thrown validation error');
      } catch (err) {
        expect(err.message).toContain('Comment is required');
      }
    });
  });

  describe('validatePost helper', () => {
    it('should return valid=true for correct post', async () => {
      const post = {
        title: 'Good Title',
        content: 'This is good content',
        author: 'Author',
        date: '2023-01-01',
      };

      const { valid, errors } = await validatePost(post);
      expect(valid).toBe(true);
      expect(Object.keys(errors)).toHaveLength(0);
    });

    it('should return errors for invalid post', async () => {
      const post = {
        title: '',
        content: 'short',
        author: '',
        date: '',
      };

      const { valid, errors } = await validatePost(post);
      expect(valid).toBe(false);
      expect(Object.keys(errors).length).toBeGreaterThan(0);
    });
  });

  describe('validateComment helper', () => {
    it('should return valid=true for correct comment', async () => {
      const comment = {
        name: 'User Name',
        text: 'Good comment text here',
      };

      const { valid, errors } = await validateComment(comment);
      expect(valid).toBe(true);
      expect(Object.keys(errors)).toHaveLength(0);
    });

    it('should return errors for invalid comment', async () => {
      const comment = {
        name: 'X',
        text: '',
      };

      const { valid, errors } = await validateComment(comment);
      expect(valid).toBe(false);
      expect(Object.keys(errors).length).toBeGreaterThan(0);
    });
  });
});
