import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { CONTACT_LINKS } from '../constants/contact';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, '', '/');
  });

  it('renders hero, real experience timeline and PT resumes by default', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Tiago Oliveira' })).toBeInTheDocument();
    expect(screen.getByText('FCamara')).toBeInTheDocument();
    expect(screen.getByText('Grupo 2MI')).toBeInTheDocument();
    expect(screen.getByText('SonarTrade')).toBeInTheDocument();
    expect(screen.getByText('cv-backend-engineer-pt.pdf')).toBeInTheDocument();
    expect(screen.getByText('cv-tech-lead-pt.pdf')).toBeInTheDocument();
  });

  it('switches language from PT to EN and updates download list', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'EN' }));

    expect(screen.getByRole('heading', { level: 2, name: 'About Me' })).toBeInTheDocument();
    expect(screen.getByText('cv-en.pdf')).toBeInTheDocument();
    expect(screen.queryByText('cv-backend-engineer-pt.pdf')).not.toBeInTheDocument();
  });

  it('toggles theme mode between light and dark', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    await user.click(screen.getByRole('button', { name: /ativar modo escuro/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    await user.click(screen.getByRole('button', { name: /ativar modo claro/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('filters experience timeline by selected role', async () => {
    const user = userEvent.setup();
    render(<App />);

    const fullstackFilter = screen.getByRole('button', { name: 'Full Stack' });
    await user.click(fullstackFilter);

    expect(screen.getByText('FCamara')).toBeInTheDocument();
    expect(screen.getByText('SonarTrade')).toBeInTheDocument();
    expect(screen.queryByText('Grupo 2MI')).not.toBeInTheDocument();
  });

  it('copies email to clipboard and displays confirmation snackbar', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<App />);

    await user.click(screen.getByRole('button', { name: /copiar e-mail/i }));

    expect(writeText).toHaveBeenCalledWith(CONTACT_LINKS.email);
    expect(await screen.findByText(/e-mail copiado/i)).toBeInTheDocument();
  });
});
