import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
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

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

test('renders the app and loads monsters', async () => {
  vi.stubEnv('REACT_APP_API_KEY', 'test-api-key');
  const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({ results: [] }),
  });

  render(<App />);

  expect(screen.getByRole('heading', { name: /Monster List/ })).toBeInTheDocument();
  expect(initializeApp).toHaveBeenCalledWith(expect.objectContaining({ apiKey: 'test-api-key' }));
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('https://www.dnd5eapi.co/api/monsters/', expect.objectContaining({ signal: expect.any(AbortSignal) })));
});

test('persists the selected theme', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({ results: [] }),
  });
  const { container, unmount } = render(<App />);
  await waitFor(() => expect(screen.queryByText('Loading monster list...')).not.toBeInTheDocument());
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(container.firstChild).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('dnd-monster-list-theme')).toBe('dark');
  unmount();

  const reloaded = render(<App />);
  expect(reloaded.container.firstChild).toHaveAttribute('data-theme', 'dark');
  await waitFor(() => expect(screen.queryByText('Loading monster list...')).not.toBeInTheDocument());
});
