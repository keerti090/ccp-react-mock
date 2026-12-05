import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Footer, Header, tokens } from 'uilib-react';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Shell for login/signup: brand header, centered card, legal footer. */
export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <Box component="header" sx={{ px: 3, py: 2, bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
        <Header type="H2" title="StreamOne Ion" titleAs="p" />
      </Box>

      <Box component="main" sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, py: 4 }}>
        <Paper elevation={0} sx={{ width: '100%', maxWidth: 420, p: 3, boxShadow: tokens.shadow.centerDefault }}>
          <Header type="H3" title={title} subtitle={subtitle} titleAs="h1" />
          {children}
        </Paper>
      </Box>

      <Footer />
    </Box>
  );
}
