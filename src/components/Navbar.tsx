import { useState } from 'react';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Link,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import type { Dictionary, Locale, ThemeMode } from '../types/content';

export const NAV_SECTIONS = [
  'about',
  'areas',
  'experience',
  'education',
  'skills',
  'downloads',
  'contact',
] as const;

type NavSectionId = (typeof NAV_SECTIONS)[number];

interface NavbarProps {
  dictionary: Dictionary;
  locale: Locale;
  themeMode: ThemeMode;
  activeSection: string;
  heroPassed: boolean;
  onChangeLocale: (nextLocale: Locale) => void;
  onToggleTheme: () => void;
}

export function Navbar({
  dictionary,
  locale,
  themeMode,
  activeSection,
  heroPassed,
  onChangeLocale,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: NavSectionId; label: string }> = [
    { id: 'about', label: dictionary.nav.about },
    { id: 'areas', label: dictionary.nav.areas },
    { id: 'experience', label: dictionary.nav.experience },
    { id: 'education', label: dictionary.nav.education },
    { id: 'skills', label: dictionary.nav.skills },
    { id: 'downloads', label: dictionary.nav.downloads },
    { id: 'contact', label: dictionary.nav.contact },
  ];

  const themeTooltip = themeMode === 'dark' ? dictionary.theme.toLight : dictionary.theme.toDark;
  const avatarSrc = `${import.meta.env.BASE_URL}images/tiago-oliveira.jpg`;

  return (
    <>
      <AppBar position="sticky" className="no-print">
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: '4rem', justifyContent: 'space-between', gap: 2 }}>
            <Link
              href="#top"
              underline="none"
              color="text.primary"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: heroPassed ? 1.25 : 0,
                fontFamily: '"Fraunces", Georgia, serif',
                fontSize: '1.15rem',
                fontWeight: 700,
                transition: 'gap 220ms cubic-bezier(0.22, 1, 0.36, 1), color 220ms ease',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <Avatar
                src={avatarSrc}
                alt={dictionary.hero.photoAlt}
                sx={{
                  width: heroPassed ? 32 : 0,
                  height: 32,
                  opacity: heroPassed ? 1 : 0,
                  transform: heroPassed ? 'scale(1)' : 'scale(0.75)',
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'width 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, transform 220ms ease',
                  '& img': { objectPosition: 'center 18%' },
                }}
              />
              <span>Tiago Oliveira</span>
            </Link>

            <Box
              component="nav"
              aria-label={dictionary.nav.primaryLabel}
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 2.5,
              }}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`#${item.id}`}
                    underline="none"
                    aria-current={isActive ? 'location' : undefined}
                    sx={{
                      position: 'relative',
                      fontSize: '0.94rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? 'primary.main' : 'text.secondary',
                      py: 0.5,
                      transition: 'color 180ms ease',
                      '&:hover': { color: 'text.primary' },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: '2px',
                        backgroundColor: 'primary.main',
                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left',
                        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                      },
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </Box>

            <Stack direction="row" spacing={0.75} alignItems="center">
              <Stack
                direction="row"
                spacing={0.5}
                role="group"
                aria-label={dictionary.lang.switcherLabel}
              >
                {(['pt', 'en'] as const).map((code) => {
                  const isSelected = locale === code;
                  return (
                    <Button
                      key={code}
                      size="small"
                      variant={isSelected ? 'contained' : 'outlined'}
                      color="primary"
                      aria-pressed={isSelected}
                      onClick={() => onChangeLocale(code)}
                      sx={{
                        minWidth: '2.45rem',
                        height: { xs: '2.5rem', md: '2.15rem' },
                        px: 1,
                        py: 0,
                        fontSize: '0.82rem',
                      }}
                    >
                      {dictionary.lang[code]}
                    </Button>
                  );
                })}
              </Stack>

              <Tooltip title={themeTooltip}>
                <IconButton
                  onClick={onToggleTheme}
                  aria-label={themeTooltip}
                  size="small"
                  sx={{
                    width: { xs: '2.5rem', md: '2.15rem' },
                    height: { xs: '2.5rem', md: '2.15rem' },
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    '&:hover': { borderColor: 'primary.main' },
                  }}
                >
                  {themeMode === 'dark' ? (
                    <LightModeRoundedIcon fontSize="small" />
                  ) : (
                    <DarkModeRoundedIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>

              <IconButton
                onClick={() => setMobileOpen(true)}
                aria-label={dictionary.nav.openMenu}
                size="small"
                sx={{
                  display: { xs: 'inline-flex', md: 'none' },
                  width: { xs: '2.5rem', md: '2.15rem' },
                  height: { xs: '2.5rem', md: '2.15rem' },
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                }}
              >
                <MenuRoundedIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 270,
            bgcolor: 'background.default',
            borderLeft: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.5 }}>
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Avatar
              src={avatarSrc}
              alt={dictionary.hero.photoAlt}
              sx={{ width: 32, height: 32, '& img': { objectPosition: 'center 18%' } }}
            />
            <Box sx={{ fontFamily: '"Fraunces", Georgia, serif', fontWeight: 700 }}>Tiago Oliveira</Box>
          </Stack>
          <IconButton onClick={() => setMobileOpen(false)} aria-label={dictionary.nav.closeMenu} size="small">
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1, py: 1.5 }}>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <ListItemButton
                key={item.id}
                component="a"
                href={`#${item.id}`}
                selected={isActive}
                onClick={() => setMobileOpen(false)}
                sx={{
                  borderRadius: 1,
                  mb: 0.5,
                  '&.Mui-selected': {
                    color: 'primary.main',
                    fontWeight: 600,
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: isActive ? 600 : 500 }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}
