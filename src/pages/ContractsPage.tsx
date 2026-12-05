import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import {
  Badge,
  Banner,
  Button,
  Combobox,
  Header,
  Icon,
  Input,
  tokens,
  type BadgeType,
  type ComboboxOption,
} from 'uilib-react';
import { AppShell } from '../layout/AppShell';
import { Card } from '../layout/Card';
import {
  CONTRACTS,
  type Contract,
  type ContractStatus,
  daysUntil,
  formatCurrency,
  formatDate,
  groupByCustomer,
} from '../data/contracts';

// ---- Status presentation ----

/** Status always carries its own wording; color is a second signal, never the only one. */
const STATUS_BADGE: Record<ContractStatus, BadgeType> = {
  Active: 'Success',
  Expiring: 'Warning',
  Expired: 'Default',
  'Pending signature': 'Information',
  Terminated: 'Error',
};

const STATUS_OPTIONS: ComboboxOption[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'Active', label: 'Active' },
  { value: 'Expiring', label: 'Expiring' },
  { value: 'Pending signature', label: 'Pending signature' },
  { value: 'Expired', label: 'Expired' },
  { value: 'Terminated', label: 'Terminated' },
];

const TYPE_OPTIONS: ComboboxOption[] = [
  { value: 'all', label: 'All types' },
  { value: 'Microsoft Customer Agreement', label: 'Microsoft Customer Agreement' },
  { value: 'Subscription agreement', label: 'Subscription agreement' },
  { value: 'Managed services', label: 'Managed services' },
  { value: 'Professional services', label: 'Professional services' },
];

const NUMERIC = { textAlign: 'end', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

// ---- Page ----

export function ContractsPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [type, setType] = useState('all');
  const [expanded, setExpanded] = useState<string[]>(['CUS-00412', 'CUS-00423']);
  const [menu, setMenu] = useState<{ anchor: HTMLElement; contract: Contract } | null>(null);

  const filtersActive = search.trim() !== '' || status !== 'all' || type !== 'all';

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return CONTRACTS.filter((c) => {
      if (status !== 'all' && c.status !== status) return false;
      if (type !== 'all' && c.type !== type) return false;
      if (!term) return true;
      return (
        c.name.toLowerCase().includes(term) ||
        c.id.toLowerCase().includes(term) ||
        (c.poNumber ?? '').toLowerCase().includes(term)
      );
    });
  }, [search, status, type]);

  const groups = useMemo(() => groupByCustomer(filtered), [filtered]);

  const totals = useMemo(
    () => ({
      contracts: filtered.length,
      customers: groups.length,
      value: filtered.reduce((sum, c) => sum + c.totalValue, 0),
      mrr: filtered.reduce((sum, c) => sum + c.mrr, 0),
      open: filtered.reduce((sum, c) => sum + c.billing.openBalance, 0),
      overdue: filtered.reduce((sum, c) => sum + c.billing.overdueAmount, 0),
      renewals: filtered.filter(
        (c) => (c.status === 'Active' || c.status === 'Expiring') && daysUntil(c.term.endDate) <= 90,
      ).length,
    }),
    [filtered, groups.length],
  );

  const clearAll = () => {
    setSearch('');
    setStatus('all');
    setType('all');
  };

  const toggleGroup = (customerId: string) =>
    setExpanded((prev) =>
      prev.includes(customerId) ? prev.filter((id) => id !== customerId) : [...prev, customerId],
    );

  const kpis = [
    { icon: 'description', label: 'Contracts', value: String(totals.contracts), tone: 'primary' as const },
    { icon: 'savings', label: 'Contract value', value: formatCurrency(totals.value), tone: 'primary' as const },
    { icon: 'autorenew', label: 'MRR under contract', value: formatCurrency(totals.mrr), tone: 'primary' as const },
    { icon: 'receipt_long', label: 'Open balance', value: formatCurrency(totals.open), tone: 'primary' as const },
    { icon: 'running_with_errors', label: 'Overdue', value: formatCurrency(totals.overdue), tone: 'error' as const },
  ];

  return (
    <AppShell activeItem="Contracts" searchPlaceholder="Search contract, customer, PO…">
      {/* Title row */}
      <Box component="section" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Header
          type="H3"
          titleAs="h1"
          title="Contracts"
          subtitle={`${totals.contracts} contracts across ${totals.customers} customers`}
        />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
          <Button label="Export" type="tertiary" size="small" showLeftIcon leftIconName="download" />
          <Button label="New contract" type="primary" size="small" showLeftIcon leftIconName="add" />
        </Box>
      </Box>

      {/* Billing attention */}
      {totals.overdue > 0 && (
        <Banner
          type="Warning"
          title={`${formatCurrency(totals.overdue)} overdue across 2 contracts`}
          description="Invoices past their payment terms. Review before the next billing run on 1 Dec 2026."
          actionLabel="Review overdue"
          onAction={() => undefined}
          dismissible
        />
      )}

      {/* Billing summary band */}
      <Box
        component="section"
        aria-label="Contract and billing totals"
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' },
        }}
      >
        {kpis.map((kpi) => (
          <Card key={kpi.label} sx={{ flexDirection: 'row', alignItems: 'center', gap: 1.5 }}>
            <Icon icon={kpi.icon} size="lg" color={kpi.tone} background={kpi.tone} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25, minWidth: 0 }}>
              <Typography sx={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.2, fontVariantNumeric: 'tabular-nums' }}>
                {kpi.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {kpi.label}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>

      {/* Table card */}
      <Paper component="section" elevation={0} sx={{ boxShadow: tokens.shadow.productCards, overflow: 'hidden' }}>
        {/* Filter bar */}
        <Box sx={{ p: 2, display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'flex-end' }}>
          <Input
            label="Search contracts"
            placeholder="Contract name, ID or PO number"
            size="small"
            nativeType="search"
            prefixIconName="search"
            type="prefix-suffix"
            value={search}
            onValueChange={(v) => setSearch(String(v ?? ''))}
            onCleared={() => setSearch('')}
            sx={{ flex: '1 1 260px', minWidth: 220 }}
          />
          <Combobox
            label="Status"
            size="sm"
            options={STATUS_OPTIONS}
            value={status}
            onValueChange={setStatus}
            fullWidth={false}
            sx={{ minWidth: 180 }}
          />
          <Combobox
            label="Type"
            size="sm"
            options={TYPE_OPTIONS}
            value={type}
            onValueChange={setType}
            fullWidth={false}
            sx={{ minWidth: 220 }}
          />
          {filtersActive && <Button label="Clear all" type="link" size="small" onClick={clearAll} />}
        </Box>

        {/* Active filters */}
        {filtersActive && (
          <Box sx={{ px: 2, pb: 2, display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Active filters:
            </Typography>
            {search.trim() !== '' && (
              <Chip size="small" label={`Search: ${search}`} onDelete={() => setSearch('')} sx={{ bgcolor: 'primary.light' }} />
            )}
            {status !== 'all' && (
              <Chip size="small" label={`Status: ${status}`} onDelete={() => setStatus('all')} sx={{ bgcolor: 'primary.light' }} />
            )}
            {type !== 'all' && (
              <Chip size="small" label={`Type: ${type}`} onDelete={() => setType('all')} sx={{ bgcolor: 'primary.light' }} />
            )}
          </Box>
        )}

        {groups.length === 0 ? (
          // Empty state: no results (pattern 10)
          <Box sx={{ py: 8, px: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, textAlign: 'center' }}>
            <Icon icon="search_off" size="lg" color="neutral" background="neutral" />
            <Header type="H4" titleAs="h2" title="No contracts match these filters" />
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
              Try a different contract name, ID or PO number, or widen the status and type filters.
            </Typography>
            <Button label="Clear filters" type="link" size="small" onClick={clearAll} />
          </Box>
        ) : (
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table size="small" aria-label="Contracts grouped by customer">
              <TableHead>
                <TableRow sx={{ bgcolor: 'background.default' }}>
                  <TableCell sx={{ width: 48 }} />
                  <TableCell sx={{ fontWeight: 600, minWidth: 260 }}>Customer / contract</TableCell>
                  <TableCell sx={{ fontWeight: 600, minWidth: 150 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600, minWidth: 200 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 600, minWidth: 130 }}>Term ends</TableCell>
                  <TableCell sx={{ fontWeight: 600, ...NUMERIC }}>Contract value</TableCell>
                  <TableCell sx={{ fontWeight: 600, ...NUMERIC }}>MRR</TableCell>
                  <TableCell sx={{ fontWeight: 600, ...NUMERIC }}>Open balance</TableCell>
                  <TableCell sx={{ width: 56 }} />
                </TableRow>
              </TableHead>

              <TableBody>
                {groups.map((group) => {
                  const open = expanded.includes(group.customer.id);
                  const panelId = `contracts-${group.customer.id}`;

                  return [
                    // ---- Customer group row ----
                    <TableRow key={group.customer.id} sx={{ bgcolor: 'background.default' }}>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => toggleGroup(group.customer.id)}
                          aria-expanded={open}
                          aria-controls={panelId}
                          aria-label={`${open ? 'Collapse' : 'Expand'} contracts for ${group.customer.name}`}
                        >
                          <Icon icon={open ? 'expand_more' : 'chevron_right'} />
                        </IconButton>
                      </TableCell>

                      <TableCell>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                          <Typography sx={{ fontWeight: 600 }}>{group.customer.name}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {group.customer.id} · {group.customer.segment} · {group.customer.region} ·{' '}
                            {group.contractCount} {group.contractCount === 1 ? 'contract' : 'contracts'}
                          </Typography>
                        </Box>
                      </TableCell>

                      <TableCell>
                        {group.attention === 'overdue' && (
                          <Badge label="Payment overdue" type="Error" badgeStyle="Toned" size="S" showPrefixIcon prefixIcon="error" />
                        )}
                        {group.attention === 'expiring' && (
                          <Badge label="Renewal due" type="Warning" badgeStyle="Toned" size="S" showPrefixIcon prefixIcon="schedule" />
                        )}
                        {group.attention === 'pending' && (
                          <Badge label="Awaiting signature" type="Information" badgeStyle="Toned" size="S" />
                        )}
                        {group.attention === 'none' && (
                          <Typography variant="body2" color="text.secondary">
                            —
                          </Typography>
                        )}
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          —
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {group.nextRenewal ? `Next ${formatDate(group.nextRenewal)}` : '—'}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ ...NUMERIC, fontWeight: 600 }}>{formatCurrency(group.totalValue)}</TableCell>
                      <TableCell sx={{ ...NUMERIC, fontWeight: 600 }}>{formatCurrency(group.totalMrr)}</TableCell>
                      <TableCell sx={{ ...NUMERIC, fontWeight: 600 }}>
                        {formatCurrency(group.openBalance)}
                        {group.overdueAmount > 0 && (
                          <Typography variant="caption" sx={{ display: 'block', color: 'error.main' }}>
                            {formatCurrency(group.overdueAmount)} overdue
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell />
                    </TableRow>,

                    // ---- Contract rows ----
                    ...(open
                      ? group.contracts.map((contract) => {
                          const days = daysUntil(contract.term.endDate);
                          const live = contract.status === 'Active' || contract.status === 'Expiring';

                          return (
                            <TableRow key={contract.id} id={panelId} hover>
                              <TableCell />

                              <TableCell sx={{ paddingInlineStart: 4 }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                                  <Button
                                    label={contract.name}
                                    type="link"
                                    size="small"
                                    onClick={() => navigate(`/contracts/${contract.id}`)}
                                    sx={{ justifyContent: 'flex-start', textAlign: 'start', p: 0, minWidth: 0 }}
                                  />
                                  <Typography variant="caption" color="text.secondary">
                                    {contract.id}
                                    {contract.poNumber ? ` · PO ${contract.poNumber}` : ' · No PO on file'}
                                  </Typography>
                                </Box>
                              </TableCell>

                              <TableCell>
                                <Badge
                                  label={contract.status}
                                  type={STATUS_BADGE[contract.status]}
                                  badgeStyle="Toned"
                                  size="S"
                                />
                              </TableCell>

                              <TableCell>
                                <Typography variant="body2">{contract.type}</Typography>
                              </TableCell>

                              <TableCell>
                                <Typography variant="body2">{formatDate(contract.term.endDate)}</Typography>
                                {live && days <= 90 && days >= 0 && (
                                  <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>
                                    in {days} days
                                  </Typography>
                                )}
                              </TableCell>

                              <TableCell sx={NUMERIC}>{formatCurrency(contract.totalValue)}</TableCell>
                              <TableCell sx={NUMERIC}>
                                {contract.mrr > 0 ? formatCurrency(contract.mrr) : '—'}
                              </TableCell>
                              <TableCell sx={NUMERIC}>
                                {formatCurrency(contract.billing.openBalance)}
                                {contract.billing.overdueAmount > 0 && (
                                  <Typography variant="caption" sx={{ display: 'block', color: 'error.main' }}>
                                    overdue
                                  </Typography>
                                )}
                              </TableCell>

                              <TableCell>
                                <Tooltip title="Contract actions">
                                  <IconButton
                                    size="small"
                                    aria-label={`Actions for ${contract.name}`}
                                    onClick={(e) => setMenu({ anchor: e.currentTarget, contract })}
                                  >
                                    <Icon icon="more_vert" />
                                  </IconButton>
                                </Tooltip>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      : []),
                  ];
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Row actions */}
      <Menu anchorEl={menu?.anchor ?? null} open={Boolean(menu)} onClose={() => setMenu(null)}>
        <MenuItem
          onClick={() => {
            if (menu) navigate(`/contracts/${menu.contract.id}`);
            setMenu(null);
          }}
        >
          View contract
        </MenuItem>
        <MenuItem onClick={() => setMenu(null)}>View invoices</MenuItem>
        <MenuItem onClick={() => setMenu(null)}>Edit payment arrangement</MenuItem>
        <MenuItem onClick={() => setMenu(null)}>Download PDF</MenuItem>
      </Menu>
    </AppShell>
  );
}
