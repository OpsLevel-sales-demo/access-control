import { useState } from 'react';
import * as Sentry from '@sentry/react';
import { signIn, signOut } from './auth.js';

export default function App() {
  const [greeting, setGreeting] = useState(null);
  const [error, setError] = useState(null);

  async function handleSignIn(method) {
    setError(null);
    try {
      const result = await signIn(method);
      setGreeting(result.greeting);
    } catch (err) {
      Sentry.captureException(err);
      setError(err.message);
    }
  }

  if (greeting) {
    return (
      <main>
        <h1>Welcome back, {greeting}</h1>
        <button onClick={() => { signOut(); setGreeting(null); }}>Sign out</button>
      </main>
    );
  }

  return (
    <main>
      <h1>Card Vault</h1>
      <button onClick={() => handleSignIn('password')}>Sign in with password</button>
      <button onClick={() => handleSignIn('sso')}>Sign in with SSO</button>
      {error && <p role="alert">Sign-in failed: {error}</p>}
    </main>
  );
}
