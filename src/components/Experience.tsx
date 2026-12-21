import { useState } from 'react';
import type { Role } from '../content/types';
import { Icon } from './Icon';
import { Tags } from './Tags';
import styles from './Experience.module.css';

export function Experience({ roles }: { roles: Role[] }) {
  const [expanded, setExpanded] = useState(() => new Set(roles.map(({ id }) => id)));
  const allOpen = expanded.size === roles.length;

  function toggle(id: string) {
    const next = new Set(expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpanded(next);
  }

  return (
    <>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setExpanded(new Set(allOpen ? [] : roles.map(({ id }) => id)))}
      >
        {allOpen ? 'Collapse timeline' : 'Expand full timeline'}
      </button>
      <ol role="list" className={styles.timeline}>
        {roles.map((role) => (
          <li key={role.id} id={`role-${role.id}`} className={styles.role}>
            <p className={styles.dates}>{role.start} – {role.end}</p>
            <div>
              <h3 className={styles.title}>
                <button type="button" aria-expanded={expanded.has(role.id)} aria-controls={role.id} onClick={() => toggle(role.id)}>
                  <span>{role.title} <span className={styles.company}>· {role.company}</span></span>
                  <Icon name="plus" size={20} />
                </button>
              </h3>
              <p className={styles.location}>{role.location}</p>
              <div className={styles.details} id={role.id} hidden={!expanded.has(role.id)}>
                <div>
                  <Tags items={role.stack} label={`Tools and techniques at ${role.company}`} />
                  <ul className={styles.highlights}>
                    {role.highlights.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
