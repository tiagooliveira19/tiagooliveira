import { Box, Chip, Container, Stack, Typography } from '@mui/material';
import type { Dictionary, RoleFilter } from '../types/content';
import { SectionHeader } from './SectionHeader';

const ROLE_FILTERS: readonly RoleFilter[] = ['all', 'backend', 'tech-lead', 'product-owner', 'fullstack'];

interface ExperienceSectionProps {
  dictionary: Dictionary;
  selectedRole: RoleFilter;
  onSelectRole: (role: RoleFilter) => void;
}

export function ExperienceSection({
  dictionary,
  selectedRole,
  onSelectRole,
}: ExperienceSectionProps) {
  const filteredItems =
    selectedRole === 'all'
      ? dictionary.experience.items
      : dictionary.experience.items.filter((item) => item.roles.includes(selectedRole));

  return (
    <Box component="section" id="experience" aria-labelledby="experience-title" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          id="experience-title"
          title={dictionary.experience.title}
          intro={dictionary.experience.intro}
        />

        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          useFlexGap
          role="group"
          aria-label={dictionary.experience.filterLabel}
          className="no-print"
          sx={{ mb: 2 }}
        >
          {ROLE_FILTERS.map((filterKey) => {
            const isActive = selectedRole === filterKey;
            return (
              <Chip
                key={filterKey}
                label={dictionary.experience.filters[filterKey]}
                clickable
                color={isActive ? 'primary' : 'default'}
                variant={isActive ? 'filled' : 'outlined'}
                aria-pressed={isActive}
                onClick={() => onSelectRole(filterKey)}
                sx={{ height: { xs: 40, sm: 32 } }}
              />
            );
          })}
        </Stack>

        <Typography variant="body2" color="text.secondary" role="status" className="no-print" sx={{ mb: 4 }}>
          {dictionary.experience.showingCount(filteredItems.length, dictionary.experience.items.length)}
        </Typography>

        <Stack
          spacing={4}
          sx={{
            borderLeft: '2px solid',
            borderColor: 'divider',
            pl: { xs: 2.5, md: 4 },
          }}
        >
          {filteredItems.map((item) => (
            <Box
              key={item.id}
              component="article"
              sx={{
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: { xs: 'calc(-1 * 20px - 5px)', md: 'calc(-1 * 32px - 5px)' },
                  top: '0.45rem',
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                },
              }}
            >
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                sx={{ mb: 0.75 }}
              >
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {item.period}
                </Typography>
                <Chip label={item.sector} size="small" variant="outlined" sx={{ height: 24, fontSize: '0.78rem' }} />
              </Stack>

              <Typography variant="h3" component="h3" sx={{ fontSize: '1.35rem', mb: 0.25 }}>
                {item.company}
              </Typography>

              <Typography
                variant="subtitle1"
                component="p"
                color="primary.main"
                sx={{ fontWeight: 600, mb: 1.5 }}
              >
                {item.role}
              </Typography>

              <Box
                component="ul"
                sx={{
                  m: 0,
                  pl: 2.25,
                  mb: 2,
                  maxWidth: '48rem',
                  color: 'text.secondary',
                  '& li': {
                    mb: 0.75,
                    lineHeight: 1.65,
                  },
                  '& li:last-child': {
                    mb: 0,
                  },
                }}
              >
                {item.highlights.map((highlight, index) => (
                  <li key={index}>
                    <Typography variant="body1" component="span" color="text.secondary">
                      {highlight}
                    </Typography>
                  </li>
                ))}
              </Box>

              <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                {item.technologies.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    variant="outlined"
                    sx={{ fontSize: '0.8rem', height: 26 }}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
