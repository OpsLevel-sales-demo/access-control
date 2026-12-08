// Fake auth backend so the demo runs without a server.
// The "sso" account mimics an identity provider that returns no `name` field.
const ACCOUNTS = {
  password: { token: 'demo-token-1', user: { id: 'u_1', name: 'Ada Lovelace', email: 'ada@example.io' } },
  sso: { token: 'demo-token-2', user: { id: 'u_2', email: 'grace@example.io' } },
};

export async function requestSignIn(method) {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return ACCOUNTS[method];
}
