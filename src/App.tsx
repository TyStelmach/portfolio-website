import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import styles from './App.module.scss';
import { Sidebar } from './components/Sidebar';
import { About } from './pages/About';
import { Experience } from './pages/Experience';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Post } from './pages/Post';
import { Project } from './pages/Project';
import { Resume } from './pages/Resume';
import { Work } from './pages/Work';
import { Writing } from './pages/Writing';

export const App = () => {
  const { pathname } = useLocation();

  // A new page should open at its top, not where the last one was scrolled to
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.layout} id="top">
      <Sidebar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/experience/hubspot" element={<Experience />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/writing/:slug" element={<Post />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};
