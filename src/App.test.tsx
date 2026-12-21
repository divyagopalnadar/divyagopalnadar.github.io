import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { NAV_ITEMS } from './content/navigation';
import { caseStudies, profile, projects, story } from './content/profile';
import { THEME_STORAGE_KEY } from './hooks/useTheme';

describe('<App />', () => {
  it('renders a single h1 with the portfolio owner’s name', () => {
    render(<App />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(profile.name);
  });

  it('has a landmark for every primary nav target', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    for (const item of NAV_ITEMS) {
      const link = within(nav).getByRole('link', { name: item.label });
      expect(link).toHaveAttribute('href', `#${item.id}`);
      expect(document.getElementById(item.id)).not.toBeNull();
    }
  });

  it('renders every project with its outbound links', () => {
    render(<App />);
    for (const project of projects) {
      const card = screen.getByRole('article', { name: project.title });
      for (const link of project.links) {
        const anchor = within(card).getByRole('link', { name: new RegExp(link.label) });
        expect(anchor).toHaveAttribute('href', link.href);
        expect(anchor).toHaveAttribute('rel', 'noreferrer');
      }
    }
  });

  it('offers email as the primary call to action', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /get in touch/i })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    );
  });

  it('plays, pauses and navigates the illustrated story, then returns focus to the monitor', async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = (name: string) => screen.getByRole('button', { name });
    await user.click(button('Play my story'));
    const first = screen.getByRole('button', { current: 'step' });
    await user.click(button('Pause story'));
    fireEvent(first, new Event('webkitAnimationEnd', { bubbles: true }));
    expect(screen.getByText(story[0].title)).toBeInTheDocument();
    await user.click(button('Resume story'));
    fireEvent(first, new Event('webkitAnimationEnd', { bubbles: true }));
    expect(screen.getByText(story[1].title)).toBeInTheDocument();
    await user.click(button('Next chapter'));
    expect(screen.getByText(story[2].title)).toBeInTheDocument();
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByText(story[4].title)).toBeInTheDocument();
    await user.click(button('Replay'));
    await user.keyboard('{Escape}');
    expect(button('Play my story')).toHaveFocus();
  });

  it('syncs the desk lamp with the header theme and links the sketchbook to projects', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Turn on the desk lamp' }));
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /open sketchbook/i })).toHaveAttribute('href', '#projects');
  });

  it('expands and collapses case studies independently', async () => {
    const user = userEvent.setup();
    render(<App />);
    const toggle = screen.getByRole('button', { name: caseStudies[0].title });
    await user.click(toggle);
    expect(screen.getByText(caseStudies[0].summary)).toBeVisible();
    expect(screen.getByText(caseStudies[1].summary)).not.toBeVisible();
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('toggles and persists the theme', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('light');

    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(screen.getByRole('button', { name: /switch to light theme/i })).toBeInTheDocument();
  });

  it('restores a saved theme on load', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});
