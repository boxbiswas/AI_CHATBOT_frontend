const UNIVERSAL_NAME_REGEX = /^[a-zA-Z\u00C0-\u017F]+(?:\s[a-zA-Z\u00C0-\u017F]+)*$/;
const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NUMERIC_DOMAIN_REGEX = /@[0-9]+\.[a-zA-Z]{2,}$/;
const PURE_NUMERIC_USER_REGEX = /^[0-9]+@/;
const SEQUENTIAL_SPAM_REGEX = /abcde|bcdef|cdefg|12345|23456|34567/i;
const REPEATED_CHAR_REGEX = /(.)\1{2,}/i;

// Validate full name against letters-only, spacing, and anti-spam rules
export const validateName = (rawName) => {
  const name = rawName.trim();
  if (!name) return 'Full name is required';
  if (name.length < 2) return 'Full name must be at least 2 characters';
  if (name.length > 70) return 'Full name is too long';
  if (!UNIVERSAL_NAME_REGEX.test(name)) {
    return 'Name must contain only letters and a single space between names';
  }
  if (REPEATED_CHAR_REGEX.test(name.replace(/\s/g, ''))) {
    return 'Name contains too many repeating characters';
  }
  return '';
};

// Validate email against structure, numeric domains, and sequential spam patterns
export const validateEmail = (rawEmail) => {
  const email = rawEmail.trim().toLowerCase();
  if (!email) return 'Email is required';
  if (email.length < 5 || !EMAIL_FORMAT_REGEX.test(email)) return 'Please enter a valid email address';
  if (NUMERIC_DOMAIN_REGEX.test(email)) return 'Purely numeric domains are not allowed';
  if (PURE_NUMERIC_USER_REGEX.test(email)) return 'Email username cannot be purely numeric';

  const username = email.split('@')[0];
  if (SEQUENTIAL_SPAM_REGEX.test(username)) return 'Sequential email patterns are not allowed';
  if (REPEATED_CHAR_REGEX.test(username)) return 'Email username contains too many repeating characters';
  return '';
};

// Validate password rules for registration or login
export const validatePassword = (password, { isLogin = false } = {}) => {
  if (!password) return 'Password is required';
  if (!isLogin && password.length < 6) return 'Password must be at least 6 characters long';
  if (password.length > 128) return 'Password is too long';
  return '';
};

// Validate complete registration form fields
export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};
  const nameError = validateName(name);
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};

// Validate login form fields
export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password, { isLogin: true });

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
};

// Validate optional profile picture URL as http or https
export const validateProfileUrl = (rawUrl) => {
  const url = (rawUrl || '').trim();
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return 'Profile picture URL must start with http:// or https://';
    }
    return '';
  } catch {
    return 'Please enter a valid image URL';
  }
};

// Validate profile edit form fields
export const validateProfileForm = ({ name, profilePictureUrl }) => {
  const errors = {};
  const nameError = validateName(name);
  const urlError = validateProfileUrl(profilePictureUrl);

  if (nameError) errors.name = nameError;
  if (urlError) errors.profilePictureUrl = urlError;

  return errors;
};

// Validate chatbot display name in Settings
export const validateAssistantName = (rawName) => {
  const name = (rawName || '').trim();
  if (!name) return 'Chatbot display name is required';
  if (name.length > 60) return 'Chatbot display name cannot exceed 60 characters';
  return '';
};
