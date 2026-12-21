import { useEffect, useState } from 'react';
import { CaseStudies } from './components/CaseStudies';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Guide, type GuideMode } from './components/Guide';
import { Hero } from './components/Hero';
import { Lab } from './components/Lab';
import { Playground } from './components/Playground';
import { Projects } from './components/Projects';
import { Section } from './components/Section';
import { SiteHeader } from './components/SiteHeader';
import { Skills } from './components/Skills';
import {
  caseStudies,
  certifications,
  education,
  experience,
  metrics,
  profile,
  projects,
  sections,
  skills,
} from './content/profile';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [guide, setGuide] = useState<GuideMode | null>(null);
  const search = () => setGuide('search');
  const ask = () => setGuide('ask');

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !event.altKey && !event.shiftKey) {
        event.preventDefault();
        if (!event.repeat) setGuide((current) => current === 'search' ? null : 'search');
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader name={profile.name} theme={theme} onToggleTheme={toggleTheme} onSearch={search} />

      <main id="main">
        <Hero profile={profile} metrics={metrics} theme={theme} onToggleTheme={toggleTheme} onSearch={search} onAsk={ask} />

        <Section id="work" title={sections.work}>
          <CaseStudies items={caseStudies} />
        </Section>

        <Section id="lab" title={sections.lab}>
          <Lab />
        </Section>

        <Section id="projects" title={sections.projects}>
          <Projects items={projects} />
        </Section>

        <Section id="playground" title={sections.playground}>
          <Playground />
        </Section>

        <Section id="experience" title={sections.experience}>
          <Experience roles={experience} />
        </Section>

        <Section id="skills" title={sections.skills}>
          <Skills groups={skills} education={education} certifications={certifications} />
        </Section>
      </main>

      <Contact profile={profile} />
      {guide && <Guide mode={guide} onClose={() => setGuide(null)} onAsk={ask} />}
    </>
  );
}
