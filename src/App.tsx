import { Route, Routes } from 'react-router-dom';
import styles from './App.module.scss';
import { Sidebar } from './components/Sidebar';

// shortcut: one placeholder for every route, replaced by real pages in step 3
const Placeholder = ({ title }: { title: string }) => (
  <>
    <h1>{title}</h1>
    <p>TODO: {title} page</p>
  </>
);

export const App = () => (
  <div className={styles.layout}>
    <Sidebar />
    <main className={styles.main}>
      <Routes>
        <Route path="/" element={<Placeholder title="Home" />} />
        <Route path="/work" element={<Placeholder title="Work" />} />
        <Route path="/work/:slug" element={<Placeholder title="Project" />} />
        {/* <Route path="/writing" element={<Placeholder title="Writing" />} />
        <Route path="/writing/:slug" element={<Placeholder title="Post" />} /> */}
        <Route path="/about" element={<Placeholder title="About" />} />
        <Route path="/resume" element={<Placeholder title="Résumé" />} />
        <Route path="*" element={<Placeholder title="Not found" />} />
      </Routes>
    </main>
  </div>
);