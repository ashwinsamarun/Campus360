/**
 * Form validation helpers for Lumos Authentication
 */

export const validateInstitutionalId = (id) => {
  if (!id || id.trim().length === 0) {
    return { isValid: false, message: 'Identity / Roll No is required' };
  }
  if (id.trim().length < 3) {
    return { isValid: false, message: 'Institutional ID must be at least 3 characters' };
  }
  return { isValid: true, message: '' };
};

export const validatePasskey = (passkey) => {
  if (!passkey || passkey.length === 0) {
    return { isValid: false, message: 'Institutional passkey is required' };
  }
  if (passkey.length < 6) {
    return { isValid: false, message: 'Passkey must be at least 6 characters' };
  }
  return { isValid: true, message: '' };
};

export const validateEmail = (email) => {
  if (!email || email.trim().length === 0) {
    return { isValid: false, message: 'Academic email is required' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { isValid: false, message: 'Please enter a valid academic email address' };
  }
  return { isValid: true, message: '' };
};
