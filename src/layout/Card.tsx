import type { ReactNode } from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { tokens } from 'uilib-react';

/**
 * The product card container: white Paper, 20px padding, productCards shadow.
 * Pattern 2 in ai/design-patterns.md.
 */
export function Card({ children, sx }: { children: ReactNode; sx?: object }) {
  return (
    <Paper
      component="article"
      elevation={0}
      sx={{
        p: 2.5,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        boxShadow: tokens.shadow.productCards,
        ...sx,
      }}
    >
      {children}
    </Paper>
  );
}

/** Small uppercase label above a group inside a card. */
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Typography
      variant="h5"
      component="h3"
      sx={{ m: 0, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'text.secondary' }}
    >
      {children}
    </Typography>
  );
}
