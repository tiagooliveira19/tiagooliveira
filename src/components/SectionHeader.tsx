import { Box, Typography } from '@mui/material';

interface SectionHeaderProps {
  id: string;
  title: string;
  intro?: string;
}

export function SectionHeader({ id, title, intro }: SectionHeaderProps) {
  return (
    <Box sx={{ mb: { xs: 4, md: 5 } }}>
      <Typography
        id={id}
        variant="h2"
        component="h2"
        sx={{
          fontSize: { xs: '1.85rem', md: '2.4rem' },
          mb: intro ? 1.5 : 0,
        }}
      >
        {title}
      </Typography>
      {intro && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: '44rem', fontSize: '1.05rem', lineHeight: 1.65 }}
        >
          {intro}
        </Typography>
      )}
    </Box>
  );
}
