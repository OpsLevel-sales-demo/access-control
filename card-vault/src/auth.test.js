import { describe, expect, it } from 'vitest';
import { getGreetingName, signIn } from './auth.js';

describe('getGreetingName', () => {
  it('returns the first name', () => {
    expect(getGreetingName({ name: 'Ada Lovelace' })).toBe('Ada');
  });

  it('falls back when the user has no name', () => {
    expect(getGreetingName({ id: 'u_2' })).toBe('there');
    expect(getGreetingName({ name: null })).toBe('there');
    expect(getGreetingName({ name: '   ' })).toBe('there');
    expect(getGreetingName(undefined)).toBe('there');
  });
});

describe('signIn', () => {
  it('signs in a user without a name', async () => {
    const requestSignIn = async () => ({ token: 't', user: { id: 'u_2' } });
    const result = await signIn('sso', { requestSignIn });
    expect(result.greeting).toBe('there');
  });

  it('signs in a user with a full profile', async () => {
    const requestSignIn = async () => ({ token: 't', user: { id: 'u_1', name: 'Ada Lovelace' } });
    const result = await signIn('password', { requestSignIn });
    expect(result.greeting).toBe('Ada');
  });
});
