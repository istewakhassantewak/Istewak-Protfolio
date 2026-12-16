import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import BackToTop from './BackToTop';
import Footer from './Footer';

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      {/* Ambient glassy dark backdrop */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-secondary/10 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[560px] h-[420px] rounded-full bg-accent/[0.06] blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.025)_0%,transparent_28%,rgba(0,0,0,0.35)_100%)]" />
      </div>

      <Navbar />
      <Outlet />
      <Footer />
      <BackToTop />
    </div>
  );
}
