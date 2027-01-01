/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { RouteProgressBar } from './components/RouteProgressBar';
import { SplashScreen } from './components/SplashScreen';
import type { PageId } from './data/portfolio';

const PackagesPage = lazy(() =>
  import('./components/PackagesPage').then((m) => ({ default: m.PackagesPage }))
);
const CreativeGallery = lazy(() =>
  import('./components/CreativeGallery').then((m) => ({ default: m.CreativeGallery }))
);
const VideoShowcase = lazy(() =>
  import('./components/VideoShowcase').then((m) => ({ default: m.VideoShowcase }))
);
const WebsiteDemos = lazy(() =>
  import('./components/WebsiteDemos').then((m) => ({ default: m.WebsiteDemos }))
);
const MetaCampaigns = lazy(() =>
  import('./components/MetaCampaigns').then((m) => ({ default: m.MetaCampaigns }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);

const VALID_PAGES: PageId[] = [
  'home',
  'packages',
  'creatives',
  'reels',
  'websites',
  'meta-ads',
  'contact',
];

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-10">
      <div className="space-y-4">
        <div className="h-4 w-32 rounded bg-zinc-200 animate-pulse" />
        <div className="h-9 w-72 max-w-full rounded bg-zinc-200 animate-pulse" />
        <div className="h-4 w-96 max-w-full rounded bg-zinc-100 animate-pulse" />
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'home';
    return readPageFromHash();
  });
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readPageFromHash());
      setTransitionKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    if (page !== currentPage) {
      setTransitionKey((k) => k + 1);
    }
    setCurrentPage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPackage = (pkgLabel: string) => {
    setSelectedPackage(pkgLabel);
    handleNavigate('contact');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F8FD] text-zinc-900">
      <SplashScreen />
      <RouteProgressBar transitionKey={transitionKey} />
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'packages' && (
            <PackagesPage onSelectPackage={handleSelectPackage} />
          )}
          {currentPage === 'creatives' && <CreativeGallery />}
          {currentPage === 'reels' && <VideoShowcase />}
          {currentPage === 'websites' && <WebsiteDemos />}
          {currentPage === 'meta-ads' && <MetaCampaigns onNavigate={handleNavigate} />}
          {currentPage === 'contact' && (
            <ContactSection
              selectedPackage={selectedPackage}
              onClearSelectedPackage={() => setSelectedPackage(null)}
            />
          )}
        </Suspense>
      </main>
      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
