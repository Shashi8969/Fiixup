import { Outlet } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';
import { QuickServiceModal } from './QuickServiceModal';
import { ScrollToTop } from './ScrollToTop';
import { FloatingButtons } from './FloatingButtons';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <QuickServiceModal />
      <FloatingButtons />
    </div>
  );
}
