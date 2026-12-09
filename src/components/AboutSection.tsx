import { Box, Container, Stack, Typography } from '@mui/material';
import type { Dictionary } from '../types/content';
import { SectionHeader } from './SectionHeader';

interface AboutSectionProps {
  dictionary: Dictionary;
}

export function AboutSection({ dictionary }: AboutSectionProps) {
  return (
    <Box component="section" id="about" aria-labelledby="about-title" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeader id="about-title" title={dictionary.about.title} />
        <Stack spacing={2.25} sx={{ maxWidth: '48rem' }}>
          {dictionary.about.paragraphs.map((paragraph, index) => (
            <Typography
              key={index}
              variant="body1"
              sx={{ fontSize: '1.0625rem', lineHeight: 1.75, color: 'text.primary' }}
            >
              {paragraph}
            </Typography>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
