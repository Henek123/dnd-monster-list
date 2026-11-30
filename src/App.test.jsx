import { render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { initializeApp } from 'firebase/app';
import App from './App';

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(() => ({})),
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({})),
  signOut: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  createUserWithEmailAndPassword: vi.fn(),
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  doc: vi.fn(),
  setDoc: vi.fn(),
  getDoc: vi.fn(),
}));

test('renders the app and loads monsters', async () => {
  vi.stubEnv('REACT_APP_API_KEY', 'test-api-key');
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    json: async () => ({ results: [] }),
  });

  render(<App />);

  expect(screen.getByRole('heading', { name: 'Monster List' })).toBeInTheDocument();
  expect(initializeApp).toHaveBeenCalledWith(expect.objectContaining({ apiKey: 'test-api-key' }));
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('https://www.dnd5eapi.co/api/monsters/'));
  fetchMock.mockRestore();
  vi.unstubAllEnvs();
});
