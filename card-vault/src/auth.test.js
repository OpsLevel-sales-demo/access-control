import { describe, expect, it } from 'vitest';
import { getGreetingName, signIn } from './auth.js';

describe('getGreetingName', () => {
  it('returns the first name', () => {
    expect(getGreetingName({ name: 'Ada Lovelace' })).toBe('Ada');
  });

  it('falls back when the user has no name', () => {
    expect(getGreetingName({ id: 'u_2' })).toBe('friend');
    expect(getGreetingName({ name: '   ' })).toBe('friend');
    expect(getGreetingName(undefined)).toBe('friend');
  });
});

describe('signIn', () => {
  it('signs in a user with a full profile', async () => {
    const requestSignIn = async () => ({ token: 't', user: { id: 'u_1', name: 'Ada Lovelace' } });
    const result = await signIn('password', { requestSignIn });
    expect(result.greeting).toBe('Ada');
  });

  it('signs in a user with no name', async () => {
    const requestSignIn = async () => ({ token: 't', user: { id: 'u_2' } });
    const result = await signIn('sso', { requestSignIn });
    expect(result.greeting).toBe('friend');
  });
});
