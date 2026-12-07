/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { ClientFitQuiz } from './components/ClientFitQuiz';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { Services } from './components/Services';
import { Tools } from './components/Tools';
import { NAV_ITEMS } from './data/portfolioData';

const THEME_MODES: ThemeMode[] = ['light', 'dark', 'system'];

function getInitialThemeMode(): ThemeMode {
  try {
    const saved = localStorage.getItem('theme-preference');
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

function applyThemeToDocument(mode: ThemeMode) {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = mode === 'dark' || (mode === 'system' && systemDark);
  document.documentElement.classList.toggle('dark', isDark);
}

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');
  const [prefillVersion, setPrefillVersion] = useState<number>(0);

  useEffect(() => {
    applyThemeToDocument(themeMode);
    try {
      localStorage.setItem('theme-preference', themeMode);
    } catch {
      // Ignore storage access errors
    }

    if (themeMode !== 'system') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => applyThemeToDocument('system');
    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [themeMode]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCycleTheme = useCallback(() => {
    setThemeMode((prev) => {
      const nextIndex = (THEME_MODES.indexOf(prev) + 1) % THEME_MODES.length;
      return THEME_MODES[nextIndex];
    });
  }, []);

  const handleSelectService = useCallback((serviceTitle: string) => {
    setPrefilledMessage(
      `Hi Clarenn, I'd like to learn more about your ${serviceTitle} service.`
    );
    setPrefillVersion((v) => v + 1);
  }, []);

  const handleApplyQuizRecommendation = useCallback((summaryText: string) => {
    setPrefilledMessage(summaryText);
    setPrefillVersion((v) => v + 1);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface dark:bg-primary-container dark:text-surface transition-colors duration-300 selection:bg-secondary-container selection:text-on-secondary-fixed">
      <Header
        themeMode={themeMode}
        onCycleTheme={handleCycleTheme}
        activeSection={activeSection}
      />
      <main className="flex-1">
        <Hero />
        <About />
        <Services onSelectService={handleSelectService} />
        <Process />
        <Tools />
        <ClientFitQuiz onApplyRecommendation={handleApplyQuizRecommendation} />
        <Contact prefilledMessage={prefilledMessage} prefillVersion={prefillVersion} />
      </main>
      <Footer />
    </div>
  );
}
