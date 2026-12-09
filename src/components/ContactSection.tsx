import { useState } from 'react';
import { Alert, Box, Button, Container, Link, Snackbar, Stack, Typography } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { CONTACT_LINKS } from '../constants/contact';
import type { Dictionary } from '../types/content';
import { trackEvent } from '../utils/analytics';
import { SectionHeader } from './SectionHeader';

interface ContactSectionProps {
  dictionary: Dictionary;
}

export function ContactSection({ dictionary }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; severity: 'success' | 'error'; message: string }>({
    open: false,
    severity: 'success',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      setSnackbar({
        open: true,
        severity: 'success',
        message: dictionary.contact.emailCopied,
      });
      trackEvent('contact_copy_email');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setSnackbar({
        open: true,
        severity: 'error',
        message: dictionary.contact.emailCopyError,
      });
    }
  };

  return (
    <Box component="section" id="contact" aria-labelledby="contact-title" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          id="contact-title"
          title={dictionary.contact.title}
          intro={dictionary.contact.intro}
        />

        <Stack spacing={2.5} alignItems="flex-start">
          <Link
            href={CONTACT_LINKS.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            underline="none"
            aria-label={dictionary.contact.linkedin}
            onClick={() => trackEvent('contact_click', { channel: 'linkedin' })}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              color: 'text.primary',
              '&:hover': { color: 'primary.main' },
            }}
          >
            <LinkedInIcon color="primary" sx={{ fontSize: '1.55rem' }} />
            <Typography variant="h4" component="span" sx={{ fontSize: { xs: '1.15rem', sm: '1.35rem' } }}>
              {CONTACT_LINKS.linkedinDisplay}
            </Typography>
          </Link>

          <Link
            href={CONTACT_LINKS.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            underline="none"
            aria-label={dictionary.contact.github}
            onClick={() => trackEvent('contact_click', { channel: 'github' })}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              color: 'text.primary',
              '&:hover': { color: 'primary.main' },
            }}
          >
            <GitHubIcon color="primary" sx={{ fontSize: '1.55rem' }} />
            <Typography variant="h4" component="span" sx={{ fontSize: { xs: '1.15rem', sm: '1.35rem' } }}>
              {CONTACT_LINKS.githubDisplay}
            </Typography>
          </Link>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ xs: 'flex-start', sm: 'center' }}>
            <Link
              href={`mailto:${CONTACT_LINKS.email}`}
              underline="none"
              aria-label={dictionary.contact.email}
              onClick={() => trackEvent('contact_click', { channel: 'email' })}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                color: 'text.primary',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <EmailOutlinedIcon color="primary" sx={{ fontSize: '1.55rem' }} />
              <Typography
                variant="h4"
                component="span"
                sx={{ fontSize: { xs: '1.1rem', sm: '1.35rem' }, wordBreak: 'break-word' }}
              >
                {CONTACT_LINKS.email}
              </Typography>
            </Link>

            <Button
              size="small"
              variant="outlined"
              color={copied ? 'primary' : 'inherit'}
              startIcon={copied ? <CheckRoundedIcon fontSize="small" /> : <ContentCopyRoundedIcon fontSize="small" />}
              onClick={handleCopyEmail}
              className="no-print"
              sx={{ py: 0.45, px: 1.25, fontSize: '0.85rem' }}
            >
              {dictionary.contact.copyEmail}
            </Button>
          </Stack>
        </Stack>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
