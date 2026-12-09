import { Box, Chip, Container, Paper, Stack, Typography } from '@mui/material';
import type { Dictionary, SkillGroup } from '../types/content';
import { SectionHeader } from './SectionHeader';

interface SkillsSectionProps {
  dictionary: Dictionary;
}

function SkillGroupGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
        gap: 2.5,
      }}
    >
      {groups.map((group) => (
        <Paper
          key={group.title}
          variant="outlined"
          sx={{
            p: 2.5,
            bgcolor: 'background.paper',
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          <Typography variant="h4" component="h4" sx={{ fontSize: '1.1rem' }}>
            {group.title}
          </Typography>
          <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
            {group.items.map((item) => (
              <Chip
                key={item}
                label={item}
                size="small"
                variant="outlined"
                sx={{
                  bgcolor: 'background.default',
                  fontSize: '0.86rem',
                  height: 'auto',
                  py: 0.45,
                  '& .MuiChip-label': {
                    whiteSpace: 'normal',
                  },
                }}
              />
            ))}
          </Stack>
        </Paper>
      ))}
    </Box>
  );
}

export function SkillsSection({ dictionary }: SkillsSectionProps) {
  return (
    <Box component="section" id="skills" aria-labelledby="skills-title" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          id="skills-title"
          title={dictionary.skills.title}
          intro={dictionary.skills.intro}
        />

        <Stack spacing={5}>
          <Box>
            <Typography variant="h3" component="h3" sx={{ fontSize: '1.35rem', mb: 2.5 }}>
              {dictionary.skills.stackTitle}
            </Typography>
            <SkillGroupGrid groups={dictionary.skills.stack} />
          </Box>

          <Box>
            <Typography variant="h3" component="h3" sx={{ fontSize: '1.35rem', mb: 2.5 }}>
              {dictionary.skills.competenciesTitle}
            </Typography>
            <SkillGroupGrid groups={dictionary.skills.competencies} />
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
