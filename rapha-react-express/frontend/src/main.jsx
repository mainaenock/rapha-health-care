import { useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { pages } from './pages.js';
import { PublicApplication } from './public-app.jsx';
import { Dashboard } from './dashboard.jsx';
import './tailwind.css';
import './site.css';

const publicRoutes = {
  '/': '/pages/home.html', '/index.html': '/pages/home.html', '/home': '/pages/home.html',
  '/about': '/pages/about.html', '/services': '/pages/services.html',
  '/doctors': '/pages/doctors.html', '/contact': '/pages/contact.html',
  '/login': '/login.html', '/register': '/register.html',
};
const pathname = window.location.pathname.replace(/^\/public(?=\/|$)/, '') || '/';
const route = publicRoutes[pathname] || pathname;
const page = pages[route];
const dashboardRole = /^\/dashboards\/(patient|doctor|admin)\.html$/.exec(route)?.[1];

function Application() {
  useLayoutEffect(() => {
    document.title = page?.title || 'Page not found • Rapha Healthcare Facility';
    document.body.className = page?.bodyClass || '';
    document.body.id = page?.bodyId || '';
  }, []);

  if (!page) return <main className="max-w-lg mx-auto p-8">
    <h1 className="text-2xl font-bold">Page not found</h1>
    <a href="/" className="text-sky-700 underline">Return to Rapha Healthcare</a>
  </main>;

  return <>
    <style>{page.css}</style>
    {dashboardRole ? <Dashboard page={page} role={dashboardRole} /> : <PublicApplication page={page} />}
  </>;
}

createRoot(document.getElementById('root')).render(<Application />);
