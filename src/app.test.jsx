import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import App from './app';
import ThemeContextProvider from './contexts/theme-context';

vi.mock('lottie-react', () => ({ default: () => null }));
vi.mock('react-typed', () => ({ default: () => null }));

afterEach(cleanup);

function renderRoute(path) {
  window.history.replaceState({}, '', path);
  return render(
    <ThemeContextProvider>
      <ThemeProvider theme={createTheme()}><App /></ThemeProvider>
    </ThemeContextProvider>,
  );
}

describe('portfolio routes', () => {
  it('renders the home page and contact form', () => {
    renderRoute('/');
    expect(screen.getAllByText(/Balaji Kanagaraju/i).length).toBeGreaterThan(0);
    expect(document.querySelector('form')).toBeInTheDocument();
  });
  it.each(['/blog', '/projects'])('renders %s directly', (path) => {
    renderRoute(path);
    expect(document.querySelector('.App, main, h1, h2')).toBeInTheDocument();
    expect(window.location.pathname).toBe(path);
  });
  it('redirects an unknown route to home', () => {
    renderRoute('/missing-page');
    expect(window.location.pathname).toBe('/');
    expect(document.querySelector('form')).toBeInTheDocument();
  });
});
