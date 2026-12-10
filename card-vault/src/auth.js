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
// Falls back to "User" when the profile has no usable `name` (e.g. SSO).
export function getGreetingName(user) {
  const name = typeof user?.name === 'string' ? user.name.trim() : '';
  const firstName = name.split(' ')[0];
  return firstName || 'User';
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
