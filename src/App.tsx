import React, { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LayerStudioPage } from './components/LayerStudioPage';
import { BioModal, ContactModal } from './components/Modals';
import { MusicPage } from './components/MusicPage';
import { Preloader } from './components/Preloader';
import { ProductionPage } from './components/ProductionPage';
import { PRELOAD_IMAGES } from './data/catalog';
import { PageRoute } from './types';
import { synthPreview } from './utils/audioPreview';

function readInitialPage(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'production' || hash === 'music' || hash === 'layers') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(readInitialPage);
  const [studioTemplateId, setStudioTemplateId] = useState<string | undefined>(undefined);
  const [preloaderVisible, setPreloaderVisible] = useState(true);

  const [contactOpen, setContactOpen] = useState(false);
  const [bioOpen, setBioOpen] = useState(false);

  const handlePreloaderDone = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      synthPreview.stop();
      setCurrentPage(readInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!preloaderVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [preloaderVisible]);

  const navigate = (page: PageRoute) => {
    synthPreview.stop();
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openLayerStudio = (templateId?: string) => {
    setStudioTemplateId(templateId);
    navigate('layers');
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {preloaderVisible && (
        <Preloader images={PRELOAD_IMAGES} onDone={handlePreloaderDone} />
      )}

      <div
        className={`flex-1 flex flex-col transition-opacity duration-400 ease-out ${
          preloaderVisible ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden={preloaderVisible || undefined}
      >
        <Header currentPage={currentPage} onNavigate={navigate} />

        <div className="flex-1">
          {currentPage === 'home' && <HomePage onOpenBio={() => setBioOpen(true)} />}
          {currentPage === 'production' && (
            <ProductionPage onOpenLayerStudio={openLayerStudio} />
          )}
          {currentPage === 'music' && <MusicPage onOpenLayerStudio={openLayerStudio} />}
          {currentPage === 'layers' && (
            <LayerStudioPage initialTemplateId={studioTemplateId} />
          )}
        </div>

        <Footer onOpenContact={() => setContactOpen(true)} />
      </div>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      {bioOpen && <BioModal onClose={() => setBioOpen(false)} />}
    </div>
  );
}
