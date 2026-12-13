import { site, experience, projects, leadership, skills } from './data/site.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Section from './components/Section.jsx'
import Timeline from './components/Timeline.jsx'
import ProjectList from './components/ProjectList.jsx'
import CommitGrid from './components/CommitGrid.jsx'
import Rich from './components/Rich.jsx'
import Footer from './components/Footer.jsx'
import Leadership from './components/Leadership.jsx'
import Skills from './components/Skills.jsx'
import ContactPage from './pages/ContactPage.jsx'
import useRoute from './hooks/useRoute.js'
import useReveal from './hooks/useReveal.js'
import useSectionGate from './hooks/useSectionGate.js'

export default function App() {
  const route = useRoute()
  useReveal(route)
  useSectionGate(route)
  return (
    <>
      <Header name={site.name} route={route} />
      {route === '/contact' ? (
        <>
          <main><ContactPage site={site} /></main>
          <Footer site={site} route={route} />
        </>
      ) : (
      <>
      <main>
        <Hero site={site} />
        <Section id="about" title="About">
          <div className="about-grid">
            <div className="about-copy reveal">
              {site.about.paragraphs.map((t) => <p key={t} className="about-lede"><Rich text={t} /></p>)}
              <dl className="about-facts">
                {site.about.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
            </div>
            <div className="reveal"><CommitGrid user={site.githubUser} /></div>
          </div>
        </Section>
        <Section id="experience" title="Experience">
          <Timeline items={experience} />
        </Section>
        <Section id="projects" title="Projects">
          <ProjectList projects={projects} />
        </Section>
        <Section id="leadership" title="Leadership">
          <Leadership item={leadership} />
        </Section>
        <Section id="skills" title="Skills">
          <Skills groups={skills} />
        </Section>
      </main>
      <Footer site={site} route={route} />
      </>
      )}
    </>
  )
}
