import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { usePolicies } from '../../store/usePolicies';
import Header from './Header';
import Sidebar from './Sidebar';

// Shell unique : <aside> et <main> sont enfants flex directs du <body> (#root = display: contents).
export default function Layout() {
  const load = usePolicies((s) => s.load);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  // Le badge « actives » de la Sidebar lit le store : on le charge ici, pas dans /regles.
  useEffect(() => {
    load();
  }, [load]);

  // Retour en haut à chaque changement de page.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <>
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#eef2f7]">
        <Header />
        <div ref={scrollRef} className="flex-1 min-h-0 flex flex-col overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </>
  );
}
