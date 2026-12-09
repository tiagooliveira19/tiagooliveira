import { Box, Container, Stack, Typography } from '@mui/material';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import type { Dictionary, EducationItem } from '../types/content';
import { SectionHeader } from './SectionHeader';

interface EducationSectionProps {
  dictionary: Dictionary;
}

function EducationTimeline({ items }: { items: EducationItem[] }) {
  return (
    <Stack
      spacing={3}
      sx={{
        borderLeft: '2px solid',
        borderColor: 'divider',
        pl: { xs: 2.5, md: 3.5 },
      }}
    >
      {items.map((item) => (
        <Box
          key={`${item.meta}-${item.title}`}
          component="article"
          sx={{
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              left: { xs: 'calc(-1 * 20px - 5px)', md: 'calc(-1 * 28px - 5px)' },
              top: '0.45rem',
              width: 9,
              height: 9,
              borderRadius: '50%',
              bgcolor: 'primary.main',
            },
          }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 0.5 }}>
            {item.meta}
          </Typography>
          <Typography variant="h4" component="h4" sx={{ fontSize: '1.2rem', mb: item.institution ? 0.5 : 0 }}>
            {item.title}
          </Typography>
          {item.institution && (
            <Typography variant="body1" color="text.secondary">
              {item.institution}
            </Typography>
          )}
        </Box>
      ))}
    </Stack>
  );
}

export function EducationSection({ dictionary }: EducationSectionProps) {
  return (
    <Box component="section" id="education" aria-labelledby="education-title" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          id="education-title"
          title={dictionary.education.title}
          intro={dictionary.education.intro}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: { xs: 5, md: 6 },
          }}
        >
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
              <SchoolOutlinedIcon color="primary" fontSize="small" />
              <Typography variant="h3" component="h3" sx={{ fontSize: '1.35rem' }}>
                {dictionary.education.academicTitle}
              </Typography>
            </Stack>
            <EducationTimeline items={dictionary.education.academic} />
          </Box>

          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
              <WorkspacePremiumOutlinedIcon color="primary" fontSize="small" />
              <Typography variant="h3" component="h3" sx={{ fontSize: '1.35rem' }}>
                {dictionary.education.certificationsTitle}
              </Typography>
            </Stack>
            <EducationTimeline items={dictionary.education.certifications} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
