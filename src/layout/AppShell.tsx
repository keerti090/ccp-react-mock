import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import { Footer, NavBar } from 'uilib-react';
import { useAuth } from '../auth/AuthContext';

/**
 * Application shell: NavBar, centered main column (max 1600px), Footer.
 * Pattern 1 in ai/design-patterns.md.
 */

export const NAV_ITEMS = [
  'Dashboard',
  'Reports',
  'Products',
  'Billing',
  'Partners',
  'Customers',
  'Contracts',
  'Support',
  'Marketplace',
  'Quotes',
  'Orders',
  'Subscriptions',
];

/** Nav items that have a route in this mock; the rest are inert. */
const NAV_ROUTES: Record<string, string> = {
  Dashboard: '/dashboard',
  Contracts: '/contracts',
  Marketplace: '/marketplace',
};

export function AppShell({
  activeItem,
  searchPlaceholder = 'Search product, customer etc.',
  children,
}: {
  activeItem: string;
  searchPlaceholder?: string;
  children: ReactNode;
}) {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <NavBar
        navItems={NAV_ITEMS}
        activeItem={activeItem}
        onNavItemClick={(item: string) => {
          const route = NAV_ROUTES[item];
          if (route) navigate(route);
        }}
        userName={user?.name ?? 'Admin'}
        searchPlaceholder={searchPlaceholder}
      />

      <Box
        component="main"
        sx={{
          flex: 1,
          width: '100%',
          maxWidth: 1600,
          mx: 'auto',
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {children}
      </Box>

      <Footer />
    </Box>
  );
}
