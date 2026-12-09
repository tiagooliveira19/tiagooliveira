import { Box, Button, Container, Divider, Stack, Typography } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import type { Dictionary, RoleFilter } from '../types/content';
import { SectionHeader } from './SectionHeader';

interface AreasSectionProps {
  dictionary: Dictionary;
  onSelectArea: (role: Exclude<RoleFilter, 'all'>) => void;
}

export function AreasSection({ dictionary, onSelectArea }: AreasSectionProps) {
  return (
    <Box component="section" id="areas" aria-labelledby="areas-title" sx={{ py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          id="areas-title"
          title={dictionary.areas.title}
          intro={dictionary.areas.intro}
        />

        <Divider />

        <Stack divider={<Divider />}>
          {dictionary.areas.items.map((item) => (
            <Box
              key={item.id}
              sx={{
                py: { xs: 2.5, md: 3.25 },
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="h3" component="h3" sx={{ fontSize: '1.35rem', mb: 0.5 }}>
                  {item.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {item.description}
                </Typography>
              </Box>

              <Button
                component="a"
                href="#experience"
                size="small"
                variant="text"
                color="primary"
                endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                onClick={() => onSelectArea(item.id)}
                className="no-print"
                sx={{ flexShrink: 0, px: 1 }}
              >
                {item.filterCta}
              </Button>
            </Box>
          ))}
        </Stack>
        <Divider />
      </Container>
    </Box>
  );
}
