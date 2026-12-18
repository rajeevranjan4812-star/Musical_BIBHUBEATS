import React, { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LayerStudioPage } from './components/LayerStudioPage';
import { BioModal, ContactModal, SoundPackModal } from './components/Modals';
import { MusicPage } from './components/MusicPage';
import { ProductionPage } from './components/ProductionPage';
import { PageRoute, SoundPack } from './types';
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

  const [contactOpen, setContactOpen] = useState(false);
  const [bioOpen, setBioOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState<SoundPack | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      synthPreview.stop();
      setCurrentPage(readInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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
      <Header currentPage={currentPage} onNavigate={navigate} />

      <div className="flex-1">
        {currentPage === 'home' && <HomePage onOpenBio={() => setBioOpen(true)} />}
        {currentPage === 'production' && (
          <ProductionPage
            onSelectPack={setSelectedPack}
            onOpenLayerStudio={openLayerStudio}
          />
        )}
        {currentPage === 'music' && <MusicPage onOpenLayerStudio={openLayerStudio} />}
        {currentPage === 'layers' && (
          <LayerStudioPage initialTemplateId={studioTemplateId} />
        )}
      </div>

      <Footer onOpenContact={() => setContactOpen(true)} />

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      {bioOpen && <BioModal onClose={() => setBioOpen(false)} />}
      {selectedPack && (
        <SoundPackModal
          pack={selectedPack}
          onClose={() => setSelectedPack(null)}
          onOpenLayerStudio={openLayerStudio}
        />
      )}
    </div>
  );
}
