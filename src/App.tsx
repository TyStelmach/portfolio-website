import { useEffect, useRef } from 'react';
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
  const shown = useRef(pathname);

  // A new page starts like a fresh load: at the top, with the next Tab on the skip link
  useEffect(() => {
    window.scrollTo(0, 0);
    if (shown.current === pathname) return;
    shown.current = pathname;
    document.body.tabIndex = -1;
    document.body.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a
        href="#content"
        className="skip-link"
        onClick={(event) => {
          // Move focus ourselves: a repeat jump to the same #content is ignored by some browsers
          event.preventDefault();
          document.getElementById('content')?.focus();
        }}
      >
        Skip to content
      </a>
      <div className={styles.layout} id="top">
        <Sidebar />
        <main className={styles.main} id="content" tabIndex={-1}>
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
    </>
  );
};
