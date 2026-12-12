const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export function validateEmail(email) {
  if (!email?.trim()) return "Email address is required";
  if (!EMAIL_REGEX.test(email.trim())) return "Enter a valid email address";
  return "";
}

export function validatePassword(password, { requireComplexity = false } = {}) {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (requireComplexity && !/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password)) {
    return "Password must include at least one letter and one number";
  }
  return "";
}

export function validateTaskForm(values) {
  const errors = {};
  if (!values.title || values.title.trim().length < 2) {
    errors.title = "Task title must be at least 2 characters";
  } else if (values.title.trim().length > 140) {
    errors.title = "Task title cannot exceed 140 characters";
  }

  if (values.description && values.description.length > 2000) {
    errors.description = "Description cannot exceed 2000 characters";
  }

  if (values.category && values.category.trim().length > 40) {
    errors.category = "Category cannot exceed 40 characters";
  }

  return errors;
}
