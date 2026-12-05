import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  DescriptionList,
  Header,
  Icon,
  type BadgeType,
  type DescriptionListItem,
} from 'uilib-react';
import { AppShell } from '../layout/AppShell';
import { Card, SectionTitle } from '../layout/Card';
import {
  type Contract,
  type ContractContact,
  type ContractStatus,
  contactsBySide,
  daysUntil,
  formatCurrency,
  formatDate,
  getContract,
  getCustomer,
} from '../data/contracts';

const STATUS_BADGE: Record<ContractStatus, BadgeType> = {
  Active: 'Success',
  Expiring: 'Warning',
  Expired: 'Default',
  'Pending signature': 'Information',
  Terminated: 'Error',
};

const TABS = ['Overview', 'Invoices', 'Payments', 'Contacts', 'Activity'];

// ---- Shared pieces ----

/** Placeholder for a tab whose content is the next build step. */
function TabStub({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <Card>
      <Box sx={{ py: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, textAlign: 'center' }}>
        <Icon icon={icon} size="lg" color="neutral" background="neutral" />
        <Header type="H4" titleAs="h2" title={title} />
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 460 }}>
          {description}
        </Typography>
      </Box>
    </Card>
  );
}

function ContactRow({ contact }: { contact: ContractContact }) {
  return (
    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', py: 1.5 }}>
      <Avatar type="initials" size="S" name={contact.name} color="blue" />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, minWidth: 0, flex: 1 }}>
        <Typography sx={{ fontWeight: 500 }}>{contact.name}</Typography>
        <Typography variant="caption" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
          {contact.jobTitle} · {contact.email}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.25 }}>
          {contact.roles.map((role) => (
            <Badge key={role} label={role} type="Default" badgeStyle="Outlined" size="S" />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function ContactList({ contract }: { contract: Contract }) {
  const sides = [
    { side: 'Reseller' as const, label: 'Reseller contacts', hint: 'Your team on this contract' },
    { side: 'Customer' as const, label: 'Customer contacts', hint: 'Named on the signed agreement' },
  ];

  return (
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, alignItems: 'start' }}>
      {sides.map(({ side, label, hint }) => {
        const contacts = contactsBySide(contract, side);
        return (
          <Card key={side}>
            <Header
              type="H4"
              titleAs="h2"
              title={label}
              subtitle={hint}
              actions={<Button label="Add contact" type="link" size="small" showLeftIcon leftIconName="person_add" />}
            />
            {contacts.length === 0 ? (
              <Alert type="Warning" description={`No ${side.toLowerCase()} contact is assigned. Invoices cannot be routed.`} />
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                {contacts.map((contact, i) => (
                  <Box
                    key={contact.id}
                    sx={{ borderTop: i === 0 ? 'none' : '1px solid', borderColor: 'divider' }}
                  >
                    <ContactRow contact={contact} />
                  </Box>
                ))}
              </Box>
            )}
          </Card>
        );
      })}
    </Box>
  );
}

// ---- Page ----

export function ContractDetailPage() {
  const { contractId = '' } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const contract = getContract(contractId);

  // Not-found state (pattern 10, page-level error)
  if (!contract) {
    return (
      <AppShell activeItem="Contracts" searchPlaceholder="Search contract, customer, PO…">
        <Card>
          <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, textAlign: 'center' }}>
            <Icon icon="error" size="lg" color="error" background="error" />
            <Header type="H3" titleAs="h1" title="Contract not found" />
            <Typography variant="body2" color="text.secondary">
              No contract matches the ID “{contractId}”. It may have been removed or you may not have access.
            </Typography>
            <Button label="Back to contracts" type="primary" size="medium" onClick={() => navigate('/contracts')} />
          </Box>
        </Card>
      </AppShell>
    );
  }

  const customer = getCustomer(contract.customerId);
  const { payment, term, billing } = contract;
  const daysToEnd = daysUntil(term.endDate);
  const live = contract.status === 'Active' || contract.status === 'Expiring';

  // Summary band
  const summary: DescriptionListItem[] = [
    { label: 'Contract value', value: formatCurrency(contract.totalValue, contract.currency) },
    { label: 'MRR', value: contract.mrr > 0 ? formatCurrency(contract.mrr, contract.currency) : '—' },
    { label: 'Term ends', value: formatDate(term.endDate) },
    {
      label: 'Next invoice',
      value: billing.nextInvoiceDate
        ? `${formatDate(billing.nextInvoiceDate)} · ${formatCurrency(billing.nextInvoiceAmount ?? 0, contract.currency)}`
        : 'Not scheduled',
    },
    { label: 'Open balance', value: formatCurrency(billing.openBalance, contract.currency) },
  ];

  const contractDetails: DescriptionListItem[] = [
    { label: 'Contract ID', value: contract.id },
    { label: 'Contract name', value: contract.name },
    { label: 'Customer', value: customer ? `${customer.name} (${customer.id})` : '—' },
    { label: 'Contract type', value: contract.type },
    { label: 'PO number', value: contract.poNumber ?? 'Not on file' },
    { label: 'Currency', value: contract.currency },
  ];

  const paymentDetails: DescriptionListItem[] = [
    { label: 'Billing frequency', value: payment.frequency },
    { label: 'Payment terms', value: payment.terms },
    { label: 'Payment method', value: payment.method },
    { label: 'PO required', value: payment.poRequired ? 'Yes — invoices blocked without a PO' : 'No' },
    { label: 'Auto-renew', value: payment.autoRenew ? 'On' : 'Off' },
  ];

  const termDetails: DescriptionListItem[] = [
    { label: 'Start date', value: formatDate(term.startDate) },
    { label: 'End date', value: formatDate(term.endDate) },
    { label: 'Length', value: `${term.months} months` },
    { label: 'Notice period', value: term.noticeDays > 0 ? `${term.noticeDays} days` : 'None' },
    {
      label: 'Time remaining',
      value: live ? (daysToEnd >= 0 ? `${daysToEnd} days` : 'Past end date') : '—',
    },
  ];

  const billingDetails: DescriptionListItem[] = [
    { label: 'Invoices issued', value: String(billing.invoiceCount) },
    { label: 'Open balance', value: formatCurrency(billing.openBalance, contract.currency) },
    { label: 'Overdue', value: formatCurrency(billing.overdueAmount, contract.currency) },
    { label: 'Unbilled usage', value: formatCurrency(billing.unbilledAmount, contract.currency) },
    {
      label: 'Last payment',
      value: billing.lastPaymentDate
        ? `${formatDate(billing.lastPaymentDate)} · ${formatCurrency(billing.lastPaymentAmount ?? 0, contract.currency)}`
        : 'None yet',
    },
  ];

  return (
    <AppShell activeItem="Contracts" searchPlaceholder="Search contract, customer, PO…">
      {/* Title row */}
      <Box component="section" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
          <Header
            type="H3"
            titleAs="h1"
            title={contract.name}
            subtitle={`${contract.id} · ${customer?.name ?? ''} · ${contract.type}`}
            showBackIcon
            backLabel="Back to contracts"
            onBack={() => navigate('/contracts')}
          />
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, paddingInlineStart: 5 }}>
            <Badge label={contract.status} type={STATUS_BADGE[contract.status]} badgeStyle="Toned" size="M" />
            {payment.autoRenew && <Badge label="Auto-renew on" type="Default" badgeStyle="Outlined" size="M" />}
            {payment.poRequired && !contract.poNumber && (
              <Badge label="PO missing" type="Warning" badgeStyle="Toned" size="M" showPrefixIcon prefixIcon="warning" />
            )}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
          <Button label="Edit contract" type="secondary" size="small" showLeftIcon leftIconName="edit" />
          <Button label="Create invoice" type="primary" size="small" showLeftIcon leftIconName="receipt_long" />
          <IconButton
            size="small"
            aria-label="More contract actions"
            onClick={(e) => setMenuAnchor(e.currentTarget)}
          >
            <Icon icon="more_vert" />
          </IconButton>
        </Box>
      </Box>

      {/* Billing attention */}
      {billing.overdueAmount > 0 && (
        <Alert
          type="Error"
          title={`${formatCurrency(billing.overdueAmount, contract.currency)} overdue`}
          description={`Payment terms are ${payment.terms}. The billing contact has been invoiced but has not paid.`}
        />
      )}
      {contract.status === 'Expiring' && (
        <Alert
          type="Warning"
          title={`Term ends in ${daysToEnd} days`}
          description={`Auto-renew is ${payment.autoRenew ? 'on' : 'off'} and notice is ${term.noticeDays} days. Start the renewal to keep billing uninterrupted.`}
        />
      )}
      {payment.poRequired && !contract.poNumber && (
        <Alert
          type="Warning"
          title="No PO number on file"
          description="This contract requires a purchase order before invoices can be issued. Ask the procurement contact to supply one."
        />
      )}

      {/* Summary band */}
      <Card>
        <DescriptionList items={summary} layout="horizontal" itemType="Vertical" size="M" />
      </Card>

      {/* Tabs */}
      <Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Tabs
          value={tab}
          onChange={(_, next: number) => setTab(next)}
          aria-label="Contract sections"
          variant="scrollable"
          scrollButtons="auto"
        >
          {TABS.map((label) => (
            <Tab key={label} label={label} id={`tab-${label}`} aria-controls={`panel-${label}`} />
          ))}
        </Tabs>
      </Box>

      {/* Overview */}
      {tab === 0 && (
        <Box
          role="tabpanel"
          id="panel-Overview"
          aria-labelledby="tab-Overview"
          sx={{ display: 'grid', gap: 2, alignItems: 'start', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' } }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <Card>
              <Header type="H4" titleAs="h2" title="Contract details" />
              <DescriptionList items={contractDetails} layout="vertical" itemType="Horizontal" size="M" divider />
            </Card>

            <Card>
              <Header
                type="H4"
                titleAs="h2"
                title="Payment arrangement"
                subtitle="Drives how and when invoices are raised"
                actions={<Button label="Change" type="link" size="small" />}
              />
              <DescriptionList items={paymentDetails} layout="vertical" itemType="Horizontal" size="M" divider />
            </Card>

            <Card>
              <Header type="H4" titleAs="h2" title="Term" />
              <DescriptionList items={termDetails} layout="vertical" itemType="Horizontal" size="M" divider />
            </Card>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <Card>
              <Header
                type="H4"
                titleAs="h2"
                title="Billing summary"
                actions={<Button label="View invoices" type="link" size="small" onClick={() => setTab(1)} />}
              />
              <DescriptionList items={billingDetails} layout="vertical" itemType="Horizontal" size="M" divider />
            </Card>

            <Card>
              <Header
                type="H4"
                titleAs="h2"
                title="Contacts"
                subtitle="By role, both sides"
                actions={<Button label="Manage" type="link" size="small" onClick={() => setTab(3)} />}
              />
              <SectionTitle>Reseller</SectionTitle>
              {contactsBySide(contract, 'Reseller').map((c) => (
                <ContactRow key={c.id} contact={c} />
              ))}
              <SectionTitle>Customer</SectionTitle>
              {contactsBySide(contract, 'Customer').map((c) => (
                <ContactRow key={c.id} contact={c} />
              ))}
            </Card>
          </Box>
        </Box>
      )}

      {/* Invoices (stub) */}
      {tab === 1 && (
        <Box role="tabpanel" id="panel-Invoices" aria-labelledby="tab-Invoices">
          <TabStub
            icon="receipt_long"
            title={`${billing.invoiceCount} invoices on this contract`}
            description="The invoice table, status filters and payment allocation come next. The payment arrangement above already defines frequency, terms and PO requirement, so this tab reads from the same contract record."
          />
        </Box>
      )}

      {/* Payments (stub) */}
      {tab === 2 && (
        <Box role="tabpanel" id="panel-Payments" aria-labelledby="tab-Payments">
          <TabStub
            icon="payments"
            title="Payments and credits"
            description="Receipts, credit notes and proration adjustments will list here, matched against the invoices on this contract."
          />
        </Box>
      )}

      {/* Contacts */}
      {tab === 3 && (
        <Box role="tabpanel" id="panel-Contacts" aria-labelledby="tab-Contacts">
          <ContactList contract={contract} />
        </Box>
      )}

      {/* Activity (stub) */}
      {tab === 4 && (
        <Box role="tabpanel" id="panel-Activity" aria-labelledby="tab-Activity">
          <TabStub
            icon="history"
            title="Contract activity"
            description="Amendments, renewals, PO updates, contact changes and billing events in one timeline, so finance can see why an invoice looks the way it does."
          />
        </Box>
      )}

      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
        <MenuItem onClick={() => setMenuAnchor(null)}>Download contract PDF</MenuItem>
        <MenuItem onClick={() => setMenuAnchor(null)}>Add amendment</MenuItem>
        <MenuItem onClick={() => setMenuAnchor(null)}>Start renewal</MenuItem>
        <MenuItem onClick={() => setMenuAnchor(null)}>Terminate contract</MenuItem>
      </Menu>
    </AppShell>
  );
}
