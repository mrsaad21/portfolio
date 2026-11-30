import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { site } from './data/site.js';
import { projects } from './data/projects.js';
import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Showreel from './components/Showreel.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Workflow from './components/Workflow.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProjectModal from './components/ProjectModal.jsx';

export default function App() {
  // modal = { list: Project[], index: number } | null
  const [modal, setModal] = useState(null);

  const openProject = useCallback((list, index) => setModal({ list, index }), []);
  const closeModal = useCallback(() => setModal(null), []);
  const changeIndex = useCallback(
    (index) => setModal((m) => (m ? { ...m, index } : m)),
    []
  );

  const featured = useMemo(() => projects.filter((p) => p.featured), [projects]);

  const openShowreel = useCallback(() => {
    const { showreel } = site;
    if (showreel.video) {
      openProject(
        [
          {
            id: 'showreel',
            title: showreel.title,
            category: 'Showreel',
            description: showreel.description,
            thumbnail: showreel.thumbnail,
            video: showreel.video,
            aspect: showreel.aspect,
            details: showreel.details,
          },
        ],
        0
      );
    } else {
      // No showreel file yet: play the featured projects back to back.
      openProject(featured.length ? featured : projects, 0);
    }
  }, [featured, openProject]);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero
          featured={featured.slice(0, 3)}
          onOpen={(project) => {
            const list = featured.length ? featured : projects;
            openProject(list, Math.max(0, list.findIndex((p) => p.id === project.id)));
          }}
        />
        {site.showreel.video && <Showreel onPlay={openShowreel} />}
        <Work onOpen={openProject} />
        <About />
        <Skills />
        <Workflow />
        <Contact />
      </main>
      <Footer />

      <AnimatePresence>
        {modal && (
          <ProjectModal
            key="project-modal"
            list={modal.list}
            index={modal.index}
            onClose={closeModal}
            onChange={changeIndex}
          />
        )}
      </AnimatePresence>
    </>
  );
}
