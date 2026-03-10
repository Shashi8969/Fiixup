import { Outlet } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';
import { QuickServiceModal } from './QuickServiceModal';
import { ScrollToTop } from './ScrollToTop';

export function Layout() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <QuickServiceModal />
    </div>
  );
}