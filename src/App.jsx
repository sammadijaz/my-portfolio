import { Suspense, lazy, useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ScrollTrigger, scrollTo } from './motion';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ContactFormPage = lazy(() => import('./pages/ContactFormPage'));

export default function App() {
  const { pathname, state } = useLocation();
  useLayoutEffect(() => {
    scrollTo(0, 0);
    if (!state?.section) return undefined;
    const id = setTimeout(() => { ScrollTrigger.refresh(); scrollTo(`#${state.section}`, 1.2); }, 300);
    return () => clearTimeout(id);
  }, [pathname, state]);

  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactFormPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </>
  );
}
