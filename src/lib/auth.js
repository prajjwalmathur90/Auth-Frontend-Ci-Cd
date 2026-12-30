import Parse, { isParseConfigured, requireParseConfiguration } from './parse.js';

export async function signUp(email, password) {
  requireParseConfiguration();
  return Parse.User.signUp(email, password, { email });
}

export async function logIn(email, password) {
  requireParseConfiguration();
  return Parse.User.logIn(email, password);
}

export async function logOut() {
  requireParseConfiguration();
  return Parse.User.logOut();
}

export function getCurrentUser() {
  if (!isParseConfigured) {
    return null;
  }
  return Parse.User.current();
}

export function getAuthErrorMessage(error) {
  if (error.message === 'Authentication is not configured. Set the Parse environment variables.') {
    return 'Authentication is not configured. Add your Parse credentials to the active .env file.';
  }

  if (error.code === 101) {
    return 'The email or password is incorrect.';
  }

  if (error.code === 100 || error.code == null) {
    return 'Unable to connect. Check your network connection and try again.';
  }

  if (error.code === 202 || error.code === 203) {
    return 'An account with this email already exists.';
  }

  if (error.code === 200 || error.code === 201) {
    return 'Please enter a valid email and password.';
  }

  return 'Something went wrong. Please try again.';
}
