/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar, type PageView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { AboutSection } from './components/AboutSection';
import { ProcessAndProof } from './components/ProcessAndProof';
import { BookingSection } from './components/BookingSection';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsPage } from './components/TermsPage';
import { Footer } from './components/Footer';
import { SERVICE_PACKAGES } from './data/services';

function getPageFromPath(pathname: string): PageView {
  if (pathname === '/privacy-policy') return 'privacy';
  if (pathname === '/terms-and-conditions') return 'terms';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(() =>
    getPageFromPath(window.location.pathname)
  );
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_PACKAGES[0].optionLabel
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToPage = (page: PageView) => {
    const targetPath =
      page === 'privacy'
        ? '/privacy-policy'
        : page === 'terms'
          ? '/terms-and-conditions'
          : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId: string) => {
    const scrollToTarget = () => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (currentPage !== 'home') {
      window.history.pushState({}, '', `/#${sectionId}`);
      setCurrentPage('home');
      window.setTimeout(scrollToTarget, 60);
    } else {
      window.history.replaceState({}, '', `/#${sectionId}`);
      scrollToTarget();
    }
  };

  const handleBookService = (serviceOptionLabel: string) => {
    setSelectedService(serviceOptionLabel);
    navigateToSection('book-now');
  };

  return (
    <div className="min-h-screen bg-[#080D09] text-[#F4F7F4]">
      <Navbar
        currentPage={currentPage}
        onNavigateSection={navigateToSection}
        onNavigatePage={navigateToPage}
      />

      <main>
        {currentPage === 'privacy' ? (
          <PrivacyPolicyPage
            onNavigateHome={() => navigateToSection('home')}
            onNavigateTerms={() => navigateToPage('terms')}
          />
        ) : currentPage === 'terms' ? (
          <TermsPage
            onNavigateHome={() => navigateToSection('home')}
            onNavigatePrivacy={() => navigateToPage('privacy')}
          />
        ) : (
          <>
            <HeroSection />
            <ServicesSection />
            <PricingSection onBookService={handleBookService} />
            <AboutSection />
            <ProcessAndProof />
            <BookingSection
              selectedService={selectedService}
              onSelectService={setSelectedService}
            />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={navigateToSection}
        onNavigatePage={navigateToPage}
      />
    </div>
  );
}
