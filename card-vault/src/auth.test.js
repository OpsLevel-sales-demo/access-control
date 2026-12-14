import { describe, expect, it } from 'vitest';
import { getGreetingName, signIn } from './auth.js';

describe('getGreetingName', () => {
  it('returns the first name', () => {
    expect(getGreetingName({ name: 'Ada Lovelace' })).toBe('Ada');
  });

  it('falls back to the email local part when name is missing', () => {
    expect(getGreetingName({ email: 'grace@example.io' })).toBe('grace');
  });

  it('falls back to a generic greeting when name and email are missing', () => {
    expect(getGreetingName({})).toBe('there');
    expect(getGreetingName(undefined)).toBe('there');
  });
});

describe('signIn', () => {
  it('signs in a user with a full profile', async () => {
    const requestSignIn = async () => ({ token: 't', user: { id: 'u_1', name: 'Ada Lovelace' } });
    const result = await signIn('password', { requestSignIn });
    expect(result.greeting).toBe('Ada');
  });

  it('signs in a user with no name field', async () => {
    const requestSignIn = async () => ({ token: 't', user: { id: 'u_2', email: 'grace@example.io' } });
    const result = await signIn('sso', { requestSignIn });
    expect(result.greeting).toBe('grace');
  });
});
