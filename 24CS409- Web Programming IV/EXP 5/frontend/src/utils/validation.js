export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,}$/;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export function validateName(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Full name is required.';
  if (trimmed.length < 3) return 'Full name must be at least 3 characters.';
  if (!NAME_REGEX.test(trimmed)) return 'Name should start with a letter and use valid characters.';
  return '';
}

export function validateEmail(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'Email address is required.';
  if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. name@quickbite.app).';
  return '';
}

export function validatePassword(value, isLogin = false) {
  const raw = String(value || '');
  if (!raw) return 'Password is required.';
  if (isLogin) {
    return raw.length < 6 ? 'Password must be at least 6 characters.' : '';
  }
  if (raw.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(raw)) return 'Include at least one uppercase letter (A-Z).';
  if (!/[a-z]/.test(raw)) return 'Include at least one lowercase letter (a-z).';
  if (!/\d/.test(raw)) return 'Include at least one number (0-9).';
  if (!/[^A-Za-z0-9]/.test(raw)) return 'Include at least one special character (e.g. @, #, !).';
  return '';
}

export function validateConfirmPassword(confirmValue, passwordValue) {
  const raw = String(confirmValue || '');
  if (!raw) return 'Please confirm your password.';
  if (raw !== String(passwordValue || '')) return 'Passwords do not match.';
  return '';
}

export function getPasswordStrength(password) {
  const raw = String(password || '');
  let score = 0;
  if (raw.length >= 8) score += 1;
  if (/[A-Z]/.test(raw) && /[a-z]/.test(raw)) score += 1;
  if (/\d/.test(raw)) score += 1;
  if (/[^A-Za-z0-9]/.test(raw)) score += 1;

  if (!raw) return { score: 0, label: 'Empty', color: '#DFD3C8' };
  if (score <= 1) return { score, label: 'Weak', color: '#DC2626' };
  if (score === 2) return { score, label: 'Fair', color: '#F59E0B' };
  if (score === 3) return { score, label: 'Good', color: '#FF6B00' };
  return { score, label: 'Strong', color: '#16A34A' };
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  const emailErr = validateEmail(email);
  const passwordErr = validatePassword(password, true);
  if (emailErr) errors.email = emailErr;
  if (passwordErr) errors.password = passwordErr;
  return errors;
}

export function validateRegisterForm({ name, email, password, confirmPassword }) {
  const errors = {};
  const nameErr = validateName(name);
  const emailErr = validateEmail(email);
  const passwordErr = validatePassword(password, false);
  const confirmErr = validateConfirmPassword(confirmPassword, password);
  if (nameErr) errors.name = nameErr;
  if (emailErr) errors.email = emailErr;
  if (passwordErr) errors.password = passwordErr;
  if (confirmErr) errors.confirmPassword = confirmErr;
  return errors;
}
