import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { caseStudies, experience } from '../content/profile';
import { courses, experiments, fieldNotes } from '../content/lab';
import { demos, segments } from '../content/playground';
import { Lab } from './Lab';
import { Playground } from './Playground';

const button = (name: string) => screen.getByRole('button', { name });

describe('Coursework and playground', () => {
  it('connects the books and mouse to the lab and playground, with a separate curriculum', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('link', { name: /Open desk books/ })).toHaveAttribute('href', '#lab');
    expect(screen.getByRole('link', { name: /Open UI Playground/ })).toHaveAttribute('href', '#playground');
    await user.click(screen.getByText('View curriculum'));
    const curriculum = document.getElementById('curriculum')!;
    expect(curriculum).toHaveAttribute('open');
    for (const course of Object.values(courses)) {
      expect(within(curriculum).getByText(course)).toBeVisible();
    }
  });

  it('lets readers inspect every recorded setting and resets between experiments', async () => {
    const user = userEvent.setup();
    render(<Lab />);
    for (const experiment of experiments) {
      await user.click(button(experiment.title));
      expect(button(experiment.options[0].label)).toHaveAttribute('aria-pressed', 'true');
      for (const run of experiment.options) {
        await user.click(button(run.label));
        expect(screen.getByText(run.finding)).toBeVisible();
        for (const value of run.values) {
          expect(screen.getByText(value.toFixed(experiment.decimals) + (experiment.unit ?? ''))).toBeVisible();
        }
        expect(run.values.length).toBe((run.labels ?? experiment.labels).length);
        expect(run.values.every((value) => value >= 0 && value <= experiment.max)).toBe(true);
      }
    }
    await user.click(screen.getByText('More from my coursework'));
    for (const note of fieldNotes) expect(screen.getByText(note.title)).toBeVisible();
  });

  it('shows the right implementation steps for each live component', async () => {
    const user = userEvent.setup();
    render(<Playground />);
    for (const demo of demos) {
      await user.click(button(demo.label));
      expect(screen.getByText(demo.steps[0].title)).toBeVisible();
      await user.click(button('Step 2, ' + demo.steps[1].title));
      expect(screen.getByText(demo.steps[1].text)).toBeVisible();
      expect(screen.getByText(demo.steps[1].file)).toBeVisible();
    }
    for (const metric of segments) {
      await user.click(button(metric.label));
      expect(screen.getByText(metric.note)).toBeVisible();
      for (const share of metric.shares) expect(screen.getByText(share + '%')).toBeVisible();
    }
    await user.click(button('Desk controls'));
    await user.click(button('Night'));
    expect(screen.getByRole('img')).toHaveAttribute('src', '/workspace/night.webp');
    await user.selectOptions(screen.getByRole('combobox'), 'mouse');
    expect(screen.getByRole('combobox')).toHaveValue('mouse');
  });
});

describe('Portfolio navigation', () => {
  it('jumps to a specific experiment or a note inside the collapsed coursework list', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(button('Open command palette'));
    await user.keyboard('dbscan{Enter}');
    await waitFor(() => expect(button('Iris clustering')).toHaveAttribute('aria-pressed', 'true'));
    await user.click(button('Ask Divya'));
    await user.keyboard('Did you use Tableau?{Enter}');
    await user.click(button('Learning analytics in Tableau'));
    await waitFor(() => expect(screen.getByText('Learning analytics in Tableau')).toBeVisible());
  });

  it('opens, filters, navigates and dismisses the command palette from the keyboard', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(button('Open command palette'));
    const search = screen.getByRole('combobox', { name: 'Search the portfolio' });
    expect(search).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(search).toHaveAttribute('aria-activedescendant', 'result-1');
    await user.type(search, 'nonexistent');
    expect(within(screen.getByRole('listbox')).queryByRole('option')).not.toBeInTheDocument();
    await user.clear(search);
    await user.type(search, 'fortiai{Enter}');
    await waitFor(() => expect(button(caseStudies[1].title)).toHaveAttribute('aria-expanded', 'true'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.click(button('WebSocket stream'));
    expect(screen.getByText(caseStudies[1].flow[2].detail)).toBeVisible();
    for (const key of ['Control', 'Meta']) {
      await user.keyboard(`{${key}>}k{/${key}}`);
      const dialog = screen.getByRole('dialog');
      expect(dialog).toBeVisible();
      fireEvent(dialog, new Event('cancel', { cancelable: true }));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    }
  });

  it('answers follow-up questions and returns focus when dismissed', async () => {
    const user = userEvent.setup();
    render(<App />);
    const opener = button('Ask Divya');
    await user.click(opener);
    await user.click(button('How have you led teams?'));
    const history = screen.getByRole('log');
    expect(history).toHaveTextContent('mentored four engineers');
    await user.type(screen.getByRole('textbox'), 'What about full-stack?{Enter}');
    expect(history).toHaveTextContent('Prisma');
    await user.type(screen.getByRole('textbox'), 'Favorite dessert?{Enter}');
    expect(history).toHaveTextContent('I don’t have that detail');
    await user.click(button('Close dialog'));
    expect(opener).toHaveFocus();
  });

  it('can collapse the résumé and inspect an individual company and stack', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(button('Collapse timeline'));
    expect(screen.getByText(experience[0].highlights[0])).not.toBeVisible();
    await user.click(button('Senior Project Engineer · Wipro Technologies'));
    expect(screen.getByText(experience[2].highlights[0])).toBeVisible();
    expect(screen.getByText('Production support')).toBeVisible();
    await user.click(button('Expand full timeline'));
    expect(screen.getByText(experience[0].highlights[0])).toBeVisible();
  });
});
