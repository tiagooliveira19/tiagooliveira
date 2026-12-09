import { Avatar, Box, Button, Container, Divider, Stack, Typography } from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import type { Dictionary } from '../types/content';

interface HeroSectionProps {
  dictionary: Dictionary;
}

export function HeroSection({ dictionary }: HeroSectionProps) {
  const photoSrc = `${import.meta.env.BASE_URL}images/tiago-oliveira.jpg`;

  return (
    <Box
      component="section"
      id="top"
      aria-labelledby="hero-name"
      sx={{
        display: 'flex',
        alignItems: 'center',
        minHeight: { xs: 'auto', md: 'calc(92svh - 4rem)' },
        py: { xs: 7, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 4, md: 6 }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 3, md: 5 }}
            alignItems={{ xs: 'flex-start', md: 'center' }}
          >
            <Avatar
              src={photoSrc}
              alt={dictionary.hero.photoAlt}
              sx={{
                width: { xs: 128, md: 160 },
                height: { xs: 128, md: 160 },
                border: '2px solid',
                borderColor: 'divider',
                boxShadow: (theme) =>
                  theme.palette.mode === 'dark'
                    ? '0 18px 40px rgba(0, 0, 0, 0.35)'
                    : '0 18px 40px rgba(26, 34, 28, 0.12)',
                '& img': { objectPosition: 'center 18%' },
              }}
            />

            <Stack spacing={2} sx={{ maxWidth: '42rem' }}>
              <Stack direction="row" spacing={2} flexWrap="wrap" alignItems="center" useFlexGap>
                <Typography
                  variant="overline"
                  color="primary.main"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: '0.09em',
                    fontSize: '0.85rem',
                    lineHeight: 1.4,
                  }}
                >
                  {dictionary.hero.kicker}
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
                  <LocationOnOutlinedIcon sx={{ fontSize: '1rem' }} />
                  <Typography variant="body2" color="text.secondary">
                    {dictionary.hero.location}
                  </Typography>
                </Stack>
              </Stack>

              <Typography
                id="hero-name"
                variant="h1"
                component="h1"
                sx={{ fontSize: { xs: '2.75rem', sm: '3.75rem', md: '4.5rem' } }}
              >
                {dictionary.hero.name}
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontSize: { xs: '1.08rem', md: '1.18rem' }, lineHeight: 1.65, maxWidth: '38rem' }}
              >
                {dictionary.hero.lead}
              </Typography>

              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ pt: 1 }} className="no-print">
                <Button
                  component="a"
                  href="#downloads"
                  variant="contained"
                  color="primary"
                  startIcon={<DownloadRoundedIcon />}
                >
                  {dictionary.hero.ctaCv}
                </Button>
                <Button
                  component="a"
                  href="#contact"
                  variant="outlined"
                  color="inherit"
                  startIcon={<MailOutlineRoundedIcon />}
                >
                  {dictionary.hero.ctaContact}
                </Button>
              </Stack>
            </Stack>
          </Stack>

          <Divider />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
              gap: { xs: 2.5, md: 4 },
            }}
          >
            {dictionary.hero.metrics.map((metric) => (
              <Box key={metric.label}>
                <Typography
                  variant="h3"
                  component="p"
                  color="primary.main"
                  sx={{ fontSize: { xs: '1.8rem', md: '2.15rem' }, mb: 0.5 }}
                >
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem' }}>
                  {metric.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
