import { useEffect, useMemo, useState } from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { AboutSection } from './components/AboutSection';
import { AreasSection } from './components/AreasSection';
import { ContactSection } from './components/ContactSection';
import { DownloadsSection } from './components/DownloadsSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { NAV_SECTIONS, Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { useScrollState } from './hooks/useScrollState';
import { dictionaries } from './i18n';
import { createAppTheme } from './theme/createAppTheme';
import type { Locale, RoleFilter, ThemeMode } from './types/content';
import { trackEvent } from './utils/analytics';
import { getInitialLocale, getInitialTheme, persistLocale, persistTheme } from './utils/preferences';

export function App() {
  const [locale, setLocale] = useState<Locale>(() => getInitialLocale());
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => getInitialTheme());
  const [selectedRole, setSelectedRole] = useState<RoleFilter>('all');

  const dictionary = dictionaries[locale];
  const theme = useMemo(() => createAppTheme(themeMode), [themeMode]);
  const { activeSection, heroPassed } = useScrollState(NAV_SECTIONS);

  useEffect(() => {
    persistTheme(themeMode);
  }, [themeMode]);

  useEffect(() => {
    persistLocale(locale);
    document.title = dictionary.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', dictionary.meta.description);
    }
  }, [locale, dictionary]);

  const handleChangeLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) {
      return;
    }
    setLocale(nextLocale);
    trackEvent('language_change', { locale: nextLocale });
  };

  const handleToggleTheme = () => {
    setThemeMode((current) => {
      const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
      trackEvent('theme_toggle', { theme: next });
      return next;
    });
  };

  const handleSelectArea = (role: Exclude<RoleFilter, 'all'>) => {
    setSelectedRole(role);
    trackEvent('experience_filter', { role });
  };

  const handleSelectRoleFilter = (role: RoleFilter) => {
    setSelectedRole(role);
    trackEvent('experience_filter', { role });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar
        dictionary={dictionary}
        locale={locale}
        themeMode={themeMode}
        activeSection={activeSection}
        heroPassed={heroPassed}
        onChangeLocale={handleChangeLocale}
        onToggleTheme={handleToggleTheme}
      />

      <Box component="main">
        <HeroSection dictionary={dictionary} />
        <AboutSection dictionary={dictionary} />
        <AreasSection dictionary={dictionary} onSelectArea={handleSelectArea} />
        <ExperienceSection
          dictionary={dictionary}
          selectedRole={selectedRole}
          onSelectRole={handleSelectRoleFilter}
        />
        <EducationSection dictionary={dictionary} />
        <SkillsSection dictionary={dictionary} />
        <DownloadsSection dictionary={dictionary} locale={locale} />
        <ContactSection dictionary={dictionary} />
      </Box>

      <Footer dictionary={dictionary} />
    </ThemeProvider>
  );
}

export default App;
