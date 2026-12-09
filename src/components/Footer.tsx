import { Box, Container, Link, Stack, Typography } from '@mui/material';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import type { Dictionary } from '../types/content';

interface FooterProps {
  dictionary: Dictionary;
}

export function Footer({ dictionary }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid',
        borderColor: 'divider',
        py: 3.5,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
        >
          <Typography variant="body2" color="text.secondary">
            {dictionary.footer.rights} © {year}
          </Typography>

          <Link
            href="#top"
            underline="hover"
            color="text.secondary"
            className="no-print"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              py: 1,
              fontSize: '0.9rem',
              '&:hover': { color: 'primary.main' },
            }}
          >
            <ArrowUpwardRoundedIcon fontSize="small" />
            <span>{dictionary.footer.backToTop}</span>
          </Link>
        </Stack>
      </Container>
    </Box>
  );
}
