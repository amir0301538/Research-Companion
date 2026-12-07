import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('pdfjs-dist', () => ({
  GlobalWorkerOptions: {},
  getDocument: vi.fn(),
}));

import App from './App';

vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('offline'))));

describe('AAA Nexus website', () => {
  it('renders verified company and team content', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Three Minds.');
    expect(screen.getAllByText('Syed Agha Shah Hussain').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Muhammad Aamir').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Abdullah Ahmed').length).toBeGreaterThan(0);
  });
});
