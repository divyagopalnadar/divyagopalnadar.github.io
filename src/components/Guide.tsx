import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { answerQuestion, destinations, normalize, questions } from '../content/guide';
import { Icon } from './Icon';
import styles from './Guide.module.css';

export type GuideMode = 'search' | 'ask';

interface GuideProps {
  mode: GuideMode;
  onClose: () => void;
  onAsk: () => void;
}

function Search({ navigate }: { navigate: (target: string) => void }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const terms = normalize(query).split(' ');
  const matches = destinations.filter(({ label, group, terms: keywords }) => {
    const text = normalize([label, group, keywords].join(' '));
    return terms.every((word) => text.includes(word));
  });

  useEffect(() => {
    document.getElementById(`result-${index}`)?.scrollIntoView?.({ block: 'nearest' });
  }, [index, query]);

  return (
    <>
      <div className={styles.search}>
        <Icon name="search" size={21} />
        <input
          type="text"
          role="combobox"
          aria-label="Search the portfolio"
          aria-controls="results"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-activedescendant={matches.length ? `result-${index}` : undefined}
          placeholder="Search projects, skills, contact…"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setIndex(0); }}
          onKeyDown={(event) => {
            if (!matches.length || event.nativeEvent.isComposing) return;
            if (event.key === 'Enter') {
              event.preventDefault();
              navigate(matches[index].target);
            }
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault();
              const direction = event.key === 'ArrowDown' ? 1 : -1;
              setIndex((index + direction + matches.length) % matches.length);
            }
          }}
        />
      </div>
      <ul id="results" className={styles.results} role="listbox" aria-label="Destinations">
        {matches.map(({ label, target, group }, i) => (
          <li
            role="option"
            key={target}
            id={`result-${i}`}
            aria-selected={i === index}
            onClick={() => navigate(target)}
          >
            <span>{label}</span><small>{group}</small>
          </li>
        ))}
      </ul>
      {!matches.length && <p className={styles.empty} role="status">No matches. Try “React”, “lab” or “contact”.</p>}
      <div className={styles.help}>↑ ↓ Navigate &nbsp; ↵ Open &nbsp; Esc Close</div>
    </>
  );
}

function Ask({ navigate }: { navigate: (target: string) => void }) {
  const [query, setQuery] = useState('');
  const [turns, setTurns] = useState<{ question: string; reply: ReturnType<typeof answerQuestion> }[]>([]);
  const history = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [turns]);

  function ask(value: string) {
    const question = value.trim();
    if (!question) return;
    setTurns((current) => [...current, { question, reply: answerQuestion(question) }]);
    setQuery('');
    input.current?.focus();
  }

  return (
    <>
      <p className={styles.info}>Answers come from this portfolio. Your questions stay in this window.</p>
      <div ref={history} className={styles.history} role="log" aria-label="Conversation">
        {turns.map(({ question, reply }, i) => (
          <div key={i}>
            <p className={styles.question}>{question}</p>
            <div className={styles.reply}>
              <p>{reply.answer}</p>
              <button type="button" onClick={() => navigate(reply.target)}>
                {reply.label} <Icon name="arrowRight" size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.suggestions}>
        {questions.filter((question) => question !== turns.at(-1)?.question).map((question) => (
          <button type="button" key={question} onClick={() => ask(question)}>{question}</button>
        ))}
      </div>
      <form className={styles.form} onSubmit={(event) => { event.preventDefault(); ask(query); }}>
        <input
          ref={input}
          aria-label="Ask a question"
          placeholder="Ask about my work…"
          value={query}
          maxLength={300}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" disabled={!query.trim()} aria-label="Send question"><Icon name="arrowUp" size={20} /></button>
      </form>
    </>
  );
}

export function Guide({ mode, onClose, onAsk }: GuideProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current!;
    const origin = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (origin instanceof HTMLElement) origin.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    dialog.current?.querySelector('input')?.focus();
  }, [mode]);

  function navigate(target: string) {
    if (target === 'ask') {
      onAsk();
      return;
    }
    onClose();
    // Wait until the modal has released focus before moving to the destination.
    requestAnimationFrame(() => {
      const destination = document.getElementById(target);
      if (!destination) return;
      const notes = destination.closest('details');
      if (notes) notes.open = true;
      if (destination instanceof HTMLButtonElement) destination.click();
      else {
        destination.tabIndex = -1;
        if (destination.matches('article, li')) {
          destination.querySelector<HTMLButtonElement>('button[aria-expanded="false"]')?.click();
        }
      }
      destination.focus({ preventScroll: true });
      const anchor = destination.closest('button')?.closest('section') ?? destination;
      if (window.location.hash === '#' + anchor.id) anchor.scrollIntoView?.();
      else window.location.hash = anchor.id;
    });
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="guide-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialog.current) onClose(); }}
    >
      <div className={styles.body}>
        <div className={styles.head}>
          <h2 id="guide-title">
            {mode === 'ask' ? <><Icon name="chat" size={22} />Ask Divya</> : 'Command palette'}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close dialog"><Icon name="close" size={20} /></button>
        </div>
        {mode === 'ask' ? <Ask navigate={navigate} /> : <Search navigate={navigate} />}
      </div>
    </dialog>
  );
}
