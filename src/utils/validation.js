import * as yup from 'yup';

export const postValidationSchema = yup.object().shape({
  title: yup
    .string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title must be less than 200 characters'),
  content: yup
    .string()
    .required('Content is required')
    .min(10, 'Content must be at least 10 characters'),
  author: yup
    .string()
    .required('Author name is required')
    .min(2, 'Author name must be at least 2 characters'),
  date: yup
    .date()
    .typeError('Date must be a valid date')
    .required('Date is required')
    .max(new Date(), 'Date cannot be in the future'),
});

export const commentValidationSchema = yup.object().shape({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters'),
  text: yup
    .string()
    .required('Comment is required')
    .min(1, 'Comment cannot be empty')
    .max(1000, 'Comment must be less than 1000 characters'),
});

export const validatePost = async (data) => {
  try {
    await postValidationSchema.validate(data);
    return { valid: true, errors: {} };
  } catch (error) {
    return { valid: false, errors: { [error.path]: error.message } };
  }
};

export const validateComment = async (data) => {
  try {
    await commentValidationSchema.validate(data);
    return { valid: true, errors: {} };
  } catch (error) {
    return { valid: false, errors: { [error.path]: error.message } };
  }
};
