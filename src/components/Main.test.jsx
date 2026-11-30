import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import Main from './Main';

vi.mock('./MonsterCard', () => ({
  default: ({ monster }) => <p>{monster.name}</p>,
}));

afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

test('shows loaded monsters while other requests fail and allows retry', async () => {
  const list = [
    { index: 'a', name: 'Alpha', challenge_rating: 1, type: 'dragon', size: 'Large' },
    { index: 'b', name: 'Beta', challenge_rating: 2, type: 'beast', size: 'Small' },
  ];
  let failBeta = true;
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(globalThis, 'fetch').mockImplementation(async url => {
    if (url.endsWith('/monsters/')) return { ok: true, json: async () => ({ results: list }) };
    if (url.endsWith('/a')) return { ok: true, json: async () => list[0] };
    if (failBeta) return { ok: false, status: 404 };
    return { ok: true, json: async () => list[1] };
  });

  render(<Main />);
  expect(await screen.findByText('Alpha')).toBeInTheDocument();
  expect(await screen.findByText(/Could not refresh 1 monster/)).toBeInTheDocument();
  failBeta = false;
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByText('Beta')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('textbox', { name: 'Search monsters' }), { target: { value: 'beta' } });
  await waitFor(() => expect(screen.queryByText('Alpha')).not.toBeInTheDocument());
});

test('sorts monsters and clears active filters', async () => {
  const list = [
    { index: 'a', name: 'Alpha', challenge_rating: 1, type: 'dragon', size: 'Large' },
    { index: 'b', name: 'Beta', challenge_rating: 2, type: 'beast', size: 'Small' },
  ];
  vi.spyOn(globalThis, 'fetch').mockImplementation(async url => {
    if (url.endsWith('/monsters/')) return { ok: true, json: async () => ({ results: list }) };
    const monster = list.find(item => url.endsWith(`/${item.index}`));
    return { ok: true, json: async () => monster };
  });
  render(<Main />);
  await screen.findByText('Beta');
  expect(screen.getByText('Showing 2 monsters')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('combobox', { name: 'Sort by:' }), { target: { value: 'cr-desc' } });
  const region = screen.getByRole('region', { name: 'Monsters' });
  expect(within(region).getByText('Beta').compareDocumentPosition(within(region).getByText('Alpha')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

  fireEvent.click(screen.getByRole('radio', { name: 'Dragon' }));
  expect(screen.getByText('1 Active')).toBeInTheDocument();
  expect(screen.getByText('Showing 1 monsters')).toBeInTheDocument();
  expect(within(region).queryByText('Beta')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
  expect(screen.getByRole('radio', { name: 'All types' })).toBeChecked();
  expect(screen.getByText('0 Active')).toBeInTheDocument();
  expect(within(region).getByText('Beta')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('combobox', { name: 'From' }), { target: { value: '2' } });
  fireEvent.click(screen.getByRole('radio', { name: 'Small' }));
  expect(screen.getByText('2 Active')).toBeInTheDocument();
  expect(within(region).queryByText('Alpha')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
  expect(screen.getByRole('combobox', { name: 'From' })).toHaveValue('0');
  expect(screen.getByRole('radio', { name: 'All sizes' })).toBeChecked();
  expect(within(region).getByText('Alpha')).toBeInTheDocument();
});

test('toggles filters and closes them with Escape', async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({ results: [] }),
  });
  render(<Main />);
  const toggle = screen.getByRole('button', { name: 'Hide filters' });
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(toggle);
  expect(screen.getByRole('complementary', { name: 'Monster filters' })).toBeVisible();
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
  await waitFor(() => expect(screen.queryByText('Loading monster list...')).not.toBeInTheDocument());
});
