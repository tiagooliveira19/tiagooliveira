import { Box, Button, Container, Divider, Stack, Typography } from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import type { Dictionary, Locale } from '../types/content';
import { trackEvent } from '../utils/analytics';
import { SectionHeader } from './SectionHeader';

interface DownloadsSectionProps {
  dictionary: Dictionary;
  locale: Locale;
}

export function DownloadsSection({ dictionary, locale }: DownloadsSectionProps) {
  return (
    <Box
      component="section"
      id="downloads"
      aria-labelledby="downloads-title"
      className="no-print"
      sx={{ py: { xs: 7, md: 10 } }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          id="downloads-title"
          title={dictionary.downloads.title}
          intro={dictionary.downloads.intro}
        />

        <Divider />

        <Stack divider={<Divider />}>
          {dictionary.downloads.items.map((item) => {
            const pdfUrl = `${import.meta.env.BASE_URL}${item.href}`;
            return (
              <Box
                key={item.id}
                sx={{
                  py: { xs: 2.5, md: 3 },
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: { xs: 'flex-start', md: 'center' },
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="h3" component="h3" sx={{ fontSize: '1.3rem', mb: 0.5 }}>
                    {item.role}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.25 }}>
                    {item.summary}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                    {item.file}
                  </Typography>
                </Box>

                <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap sx={{ flexShrink: 0 }}>
                  <Button
                    component="a"
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    variant="outlined"
                    color="inherit"
                    startIcon={<OpenInNewRoundedIcon fontSize="small" />}
                    onClick={() =>
                      trackEvent('cv_preview', {
                        file_name: item.file,
                        role: item.role,
                        locale,
                      })
                    }
                  >
                    {dictionary.downloads.previewAction}
                  </Button>
                  <Button
                    component="a"
                    href={pdfUrl}
                    download={item.file}
                    size="small"
                    variant="contained"
                    color="primary"
                    startIcon={<DownloadRoundedIcon fontSize="small" />}
                    onClick={() =>
                      trackEvent('cv_download', {
                        file_name: item.file,
                        role: item.role,
                        locale,
                      })
                    }
                  >
                    {dictionary.downloads.downloadAction}
                  </Button>
                </Stack>
              </Box>
            );
          })}
        </Stack>
        <Divider />
      </Container>
    </Box>
  );
}
