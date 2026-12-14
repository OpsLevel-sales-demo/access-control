import { requestSignIn } from './api.js';

/**
 * Auth helpers for Card Vault.
 *
 * getGreetingName picks the first name to show in the header
 * ("Welcome back, Ada"). signIn calls the auth backend, stores
 * the session token and returns the signed-in user along with
 * the greeting name.
 */

let session = null;

export function getSession() {
  return session;
}

// Returns the user's first name, e.g. "Ada" for "Ada Lovelace".
// Falls back to the email local part, then "there", when `name` is missing.
export function getGreetingName(user) {
  if (typeof user?.name === 'string' && user.name.trim()) {
    return user.name.trim().split(' ')[0];
  }
  if (typeof user?.email === 'string' && user.email.split('@')[0].trim()) {
    return user.email.split('@')[0].trim();
  }
  return 'there';
}

// Signs the user in and returns the profile plus the greeting name.
export async function signIn(method, deps = { requestSignIn }) {
  const response = await deps.requestSignIn(method);
  session = { token: response.token };
  const greeting = getGreetingName(response.user);
  session.user = response.user;
  return { user: response.user, greeting };
}

export function signOut() {
  session = null;
}
