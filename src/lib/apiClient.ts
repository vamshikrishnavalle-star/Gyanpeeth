import { auth } from '../firebase';

/**
 * Fetches an API route, automatically attaching the current Firebase user's ID token
 * when signed in.
 */
export async function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers || {});
  if (!headers.has('Content-Type') && init.body) {
    headers.set('Content-Type', 'application/json');
  }

  const user = auth.currentUser;
  if (user) {
    try {
      const token = await user.getIdToken();
      headers.set('Authorization', `Bearer ${token}`);
    } catch (err) {
      console.warn('Could not attach Firebase ID token:', err);
    }
  }

  return fetch(input, { ...init, headers });
}
