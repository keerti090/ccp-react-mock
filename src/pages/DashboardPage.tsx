import { useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import {
  Alert,
  Badge,
  Button,
  Combobox,
  DescriptionList,
  Header,
  Icon,
  SegmentedControl,
  type BadgeType,
  type ComboboxOption,
  type DescriptionListItem,
  type SegmentItem,
} from 'uilib-react';
import { AppShell } from '../layout/AppShell';
import { Card, SectionTitle } from '../layout/Card';

// ---- Mock data (same as CP-mock/src/app/pages/dashboard/dashboard.component.ts) ----

const DATE_RANGES: ComboboxOption[] = [
  { value: 'ytd', label: 'Year to Date' },
  { value: 'mtd', label: 'Month to Date' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
];

const CURRENCIES: ComboboxOption[] = ['USD', 'EUR', 'GBP', 'INR'].map((c) => ({ value: c, label: c }));

interface Kpi {
  icon: string;
  value: string;
  label: string;
  trend: string;
  trendType: BadgeType;
}

const KPIS: Kpi[] = [
  { icon: 'attach_money', value: '$7,596', label: 'Monthly Revenue', trend: '+8.4%', trendType: 'Success' },
  { icon: 'monitoring', value: '6', label: 'Active Subscriptions', trend: '+1 this month', trendType: 'Success' },
  { icon: 'group', value: '8', label: 'Active Customers', trend: '+6.8%', trendType: 'Success' },
  { icon: 'autorenew', value: '6', label: 'Renewals (60 days)', trend: 'Due soon', trendType: 'Warning' },
  { icon: 'error', value: '2', label: 'At-Risk Subscriptions', trend: 'Needs attention', trendType: 'Error' },
];

const PRODUCT_REVENUE = [
  { name: 'M365 Business Basic', amount: '$2,583', percent: 34 },
  { name: 'M365 Business Standard', amount: '$2,127', percent: 28 },
  { name: 'M365 Business Premium', amount: '$1,671', percent: 22 },
  { name: 'Teams Essentials', amount: '$1,215', percent: 16 },
];

const TOP_CUSTOMERS: DescriptionListItem[] = [
  { label: 'Techify Inc', value: '$1,380' },
  { label: 'Nova Digital', value: '$1,090' },
  { label: 'CloudBase Corp', value: '$970' },
  { label: 'DataSync Ltd', value: '$820' },
  { label: 'Apex Solutions', value: '$690' },
];

const CUSTOMER_VIEWS: SegmentItem[] = [{ label: 'Revenue' }, { label: 'Subscriptions' }];

// ---- Layout helpers ----

function ChartPlaceholder({ label }: { label: string }) {
  return (
    <Box
      role="img"
      aria-label={label}
      sx={{
        minHeight: { xs: 220, md: 280 },
        border: '1px dashed',
        borderColor: 'divider',
        borderRadius: 1,
        bgcolor: 'background.default',
      }}
    />
  );
}

const viewReport = (title: string) => (
  <Button label="View report" type="link" size="small" showRightIcon rightIconName="open_in_new" aria-label={`View report: ${title}`} />
);

// ---- Page ----

export function DashboardPage() {
  const [dateRange, setDateRange] = useState('ytd');
  const [currency, setCurrency] = useState('USD');
  const [customerView, setCustomerView] = useState(0);

  return (
    <AppShell activeItem="Dashboard">
      {/* Welcome + toolbar */}
      <Box component="section" sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2 }}>
        <Header type="H3" titleAs="h1" title="Welcome, New SMP Reseller!" />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
          <Combobox label="Date range" size="sm" options={DATE_RANGES} value={dateRange} onValueChange={setDateRange} sx={{ minWidth: 160 }} fullWidth={false} />
          <Combobox label="Currency" size="sm" options={CURRENCIES} value={currency} onValueChange={setCurrency} sx={{ minWidth: 110 }} fullWidth={false} />
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
            <Button label="Add widgets" type="link" size="small" showRightIcon rightIconName="expand_more" />
            <Button label="Reorder widgets" type="link" size="small" />
            <Button label="Save dashboard" type="primary" size="small" state="disabled" />
          </Box>
        </Box>
      </Box>

      {/* KPI row: 1 → 2 → 3 → 5 columns */}
      <Box
        component="section"
        aria-label="Key metrics"
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' },
        }}
      >
        {KPIS.map((kpi) => (
          <Card key={kpi.label} sx={{ flexDirection: 'row', alignItems: 'center', gap: 1.5 }}>
            <Icon icon={kpi.icon} size="lg" color="primary" background="primary" />
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0.25, minWidth: 0 }}>
              <Typography sx={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.2 }}>{kpi.value}</Typography>
              <Typography variant="body2" color="text.secondary">{kpi.label}</Typography>
              <Badge label={kpi.trend} type={kpi.trendType} badgeStyle="Toned" size="S" />
            </Box>
          </Card>
        ))}
      </Box>

      {/* Widgets */}
      <Box
        component="section"
        aria-label="Widgets"
        sx={{ display: 'grid', gap: 2, alignItems: 'start', gridTemplateColumns: { xs: '1fr', lg: '1fr 1.4fr' } }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          {/* FinOps */}
          <Card>
            <Header
              type="H4"
              titleAs="h2"
              title="FinOps Analysis"
              subtitle="Microsoft 365 subscription revenue"
              actions={
                <IconButton aria-label="More options: FinOps Analysis" size="small">
                  <Icon icon="more_horiz" />
                </IconButton>
              }
            />

            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 1.5, rowGap: 1 }}>
              <Typography component="span" sx={{ fontSize: '1.75rem', fontWeight: 600 }}>$7,596</Typography>
              <Typography component="span" variant="body2" color="text.secondary">Monthly Recurring Revenue</Typography>
              <Badge label="+$593 (8.5%) vs last mo" type="Success" badgeStyle="Toned" showPrefixIcon prefixIcon="trending_up" />
            </Box>

            <SectionTitle>Revenue by product</SectionTitle>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {PRODUCT_REVENUE.map((p) => (
                <li key={p.name}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, fontSize: '0.875rem', mb: 0.5 }}>
                    <span>{p.name}</span>
                    <Box component="span" sx={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {p.amount}
                      <Box component="small" sx={{ color: 'text.secondary', marginInlineStart: 1 }}>{p.percent}%</Box>
                    </Box>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={Math.min(p.percent * 2, 100)}
                    aria-label={`${p.name} share of revenue`}
                    aria-valuetext={`${p.percent}%`}
                    sx={{ height: 4, borderRadius: 0.25, bgcolor: 'action.hover' }}
                  />
                </li>
              ))}
            </Box>

            <SectionTitle>Insights</SectionTitle>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Alert type="Warning" role="note" description="3 licenses unused 30+ days — downgrade could save $135/mo" />
              <Alert type="Information" role="note" description="5 customers eligible for Business Premium upgrade — $390/mo upsell opportunity" />
            </Box>
          </Card>

          {/* Daily revenue chart (placeholder) */}
          <Card>
            <Header type="H4" titleAs="h2" title="Daily Revenue" subtitle="Last 30 days" actions={viewReport('Daily Revenue')} />
            <ChartPlaceholder label="Daily revenue chart (placeholder)" />
          </Card>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          {/* Top 5 customers */}
          <Card>
            <Header
              type="H4"
              titleAs="h2"
              title="Top 5 by Customer Revenue"
              subtitle="Current month MRR"
              actions={viewReport('Top 5 by Customer Revenue')}
            />
            <SegmentedControl
              aria-label="Customer view"
              size="S"
              items={CUSTOMER_VIEWS}
              selectedIndex={customerView}
              onSelectedIndexChange={setCustomerView}
              sx={{ alignSelf: 'flex-start' }}
            />
            {/* TODO: replace with a bar chart */}
            <DescriptionList items={TOP_CUSTOMERS} layout="vertical" itemType="Horizontal" size="M" divider />
          </Card>

          {/* Cumulative revenue chart (placeholder) */}
          <Card>
            <Header type="H4" titleAs="h2" title="Cumulative Revenue" subtitle="Year-over-year comparison" actions={viewReport('Cumulative Revenue')} />
            <ChartPlaceholder label="Cumulative revenue chart (placeholder)" />
          </Card>
        </Box>
      </Box>
    </AppShell>
  );
}
