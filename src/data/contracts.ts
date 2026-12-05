/**
 * Mock contract data for the Contract Management draft.
 *
 * Shape is deliberately billing-first: every contract carries the payment arrangement,
 * the term, the PO reference and a billing summary, so this module can become the single
 * source the invoicing screens read from.
 */

export type ContractStatus = 'Active' | 'Expiring' | 'Expired' | 'Pending signature' | 'Terminated';

export type ContractType =
  | 'Microsoft Customer Agreement'
  | 'Subscription agreement'
  | 'Managed services'
  | 'Professional services';

export type BillingFrequency = 'Monthly' | 'Quarterly' | 'Annual';

export type PaymentMethod = 'Invoice' | 'ACH transfer' | 'Credit card';

export type PaymentTerms = 'Due on receipt' | 'Net 15' | 'Net 30' | 'Net 45' | 'Net 60';

/** A contact can hold several roles on the same contract. */
export type ContactRole =
  | 'Signatory'
  | 'Billing'
  | 'Technical'
  | 'Procurement'
  | 'Account manager';

export type ContactSide = 'Reseller' | 'Customer';

export interface ContractContact {
  id: string;
  name: string;
  email: string;
  jobTitle: string;
  side: ContactSide;
  roles: ContactRole[];
}

export interface PaymentArrangement {
  frequency: BillingFrequency;
  terms: PaymentTerms;
  method: PaymentMethod;
  /** Invoices are blocked until a PO is on file. */
  poRequired: boolean;
  autoRenew: boolean;
  currency: string;
}

export interface ContractTerm {
  /** ISO dates. */
  startDate: string;
  endDate: string;
  months: number;
  /** Days of notice required to cancel before the end date. */
  noticeDays: number;
}

export interface BillingSummary {
  nextInvoiceDate: string | null;
  nextInvoiceAmount: number | null;
  /** Invoiced and not yet paid. */
  openBalance: number;
  /** Past the due date. */
  overdueAmount: number;
  /** Consumed but not yet invoiced. */
  unbilledAmount: number;
  lastPaymentDate: string | null;
  lastPaymentAmount: number | null;
  invoiceCount: number;
}

export interface Contract {
  id: string;
  name: string;
  customerId: string;
  status: ContractStatus;
  type: ContractType;
  /** Total committed value over the whole term. */
  totalValue: number;
  /** Monthly recurring revenue attributed to this contract. */
  mrr: number;
  currency: string;
  poNumber: string | null;
  term: ContractTerm;
  payment: PaymentArrangement;
  contacts: ContractContact[];
  billing: BillingSummary;
}

export interface Customer {
  id: string;
  name: string;
  segment: 'SMB' | 'Mid-market' | 'Enterprise';
  region: 'NA' | 'EMEA' | 'APAC';
}

// ---- Customers ----

export const CUSTOMERS: Customer[] = [
  { id: 'CUS-00412', name: 'Techify Inc', segment: 'Mid-market', region: 'NA' },
  { id: 'CUS-00418', name: 'Nova Digital', segment: 'SMB', region: 'EMEA' },
  { id: 'CUS-00423', name: 'CloudBase Corp', segment: 'Enterprise', region: 'NA' },
  { id: 'CUS-00431', name: 'DataSync Ltd', segment: 'SMB', region: 'EMEA' },
  // Long name on purpose: tests wrapping in group rows and the detail header.
  { id: 'CUS-00447', name: 'Meridian Logistics & Freight Solutions International', segment: 'Enterprise', region: 'APAC' },
];

// ---- Contacts ----

const RESELLER_AM: ContractContact = {
  id: 'CON-R-001',
  name: 'Jane Cooper',
  email: 'jane.cooper@smpreseller.com',
  jobTitle: 'Account Manager',
  side: 'Reseller',
  roles: ['Account manager', 'Signatory'],
};

const RESELLER_BILLING: ContractContact = {
  id: 'CON-R-002',
  name: 'Marcus Whitfield',
  email: 'ar@smpreseller.com',
  jobTitle: 'Accounts Receivable Lead',
  side: 'Reseller',
  roles: ['Billing'],
};

// ---- Contracts ----

export const CONTRACTS: Contract[] = [
  {
    id: 'CTR-10021',
    name: 'Microsoft 365 — Techify Inc',
    customerId: 'CUS-00412',
    status: 'Active',
    type: 'Microsoft Customer Agreement',
    totalValue: 49_680,
    mrr: 1_380,
    currency: 'USD',
    poNumber: 'PO-2026-4417',
    term: { startDate: '2025-02-01', endDate: '2028-01-31', months: 36, noticeDays: 30 },
    payment: { frequency: 'Monthly', terms: 'Net 30', method: 'Invoice', poRequired: true, autoRenew: true, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      RESELLER_BILLING,
      {
        id: 'CON-C-101',
        name: 'Priya Raman',
        email: 'priya.raman@techify.com',
        jobTitle: 'IT Director',
        side: 'Customer',
        roles: ['Signatory', 'Technical'],
      },
      {
        id: 'CON-C-102',
        name: 'Daniel Osei',
        email: 'ap@techify.com',
        jobTitle: 'Finance Manager',
        side: 'Customer',
        roles: ['Billing', 'Procurement'],
      },
    ],
    billing: {
      nextInvoiceDate: '2026-12-01',
      nextInvoiceAmount: 1_380,
      openBalance: 1_380,
      overdueAmount: 0,
      unbilledAmount: 210,
      lastPaymentDate: '2026-11-04',
      lastPaymentAmount: 1_380,
      invoiceCount: 22,
    },
  },
  {
    id: 'CTR-10044',
    name: 'Managed endpoint support — Techify Inc',
    customerId: 'CUS-00412',
    status: 'Expiring',
    type: 'Managed services',
    totalValue: 14_400,
    mrr: 600,
    currency: 'USD',
    poNumber: 'PO-2026-4418',
    term: { startDate: '2025-01-15', endDate: '2027-01-14', months: 24, noticeDays: 60 },
    payment: { frequency: 'Monthly', terms: 'Net 30', method: 'Invoice', poRequired: true, autoRenew: false, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      {
        id: 'CON-C-101',
        name: 'Priya Raman',
        email: 'priya.raman@techify.com',
        jobTitle: 'IT Director',
        side: 'Customer',
        roles: ['Signatory', 'Technical', 'Billing'],
      },
    ],
    billing: {
      nextInvoiceDate: '2026-12-01',
      nextInvoiceAmount: 600,
      openBalance: 0,
      overdueAmount: 0,
      unbilledAmount: 0,
      lastPaymentDate: '2026-11-04',
      lastPaymentAmount: 600,
      invoiceCount: 22,
    },
  },
  {
    id: 'CTR-10073',
    name: 'Microsoft 365 — Nova Digital',
    customerId: 'CUS-00418',
    status: 'Active',
    type: 'Microsoft Customer Agreement',
    totalValue: 26_160,
    mrr: 1_090,
    currency: 'USD',
    poNumber: null,
    term: { startDate: '2026-03-01', endDate: '2028-02-29', months: 24, noticeDays: 30 },
    payment: { frequency: 'Monthly', terms: 'Net 15', method: 'Credit card', poRequired: false, autoRenew: true, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      RESELLER_BILLING,
      {
        id: 'CON-C-201',
        name: 'Elena Fischer',
        email: 'elena.fischer@novadigital.de',
        jobTitle: 'Managing Director',
        side: 'Customer',
        roles: ['Signatory', 'Billing', 'Procurement'],
      },
    ],
    billing: {
      nextInvoiceDate: '2026-12-01',
      nextInvoiceAmount: 1_090,
      openBalance: 0,
      overdueAmount: 0,
      unbilledAmount: 95,
      lastPaymentDate: '2026-11-02',
      lastPaymentAmount: 1_090,
      invoiceCount: 9,
    },
  },
  {
    id: 'CTR-10090',
    name: 'Azure consumption — CloudBase Corp',
    customerId: 'CUS-00423',
    status: 'Active',
    type: 'Subscription agreement',
    totalValue: 116_400,
    mrr: 970,
    currency: 'USD',
    poNumber: 'PO-CB-88120',
    term: { startDate: '2024-07-01', endDate: '2029-06-30', months: 60, noticeDays: 90 },
    payment: { frequency: 'Monthly', terms: 'Net 45', method: 'ACH transfer', poRequired: true, autoRenew: true, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      RESELLER_BILLING,
      {
        id: 'CON-C-301',
        name: 'Thomas Reinhardt',
        email: 'thomas.reinhardt@cloudbase.com',
        jobTitle: 'VP Infrastructure',
        side: 'Customer',
        roles: ['Signatory'],
      },
      {
        id: 'CON-C-302',
        name: 'Aisha Mohammed',
        email: 'accounts.payable@cloudbase.com',
        jobTitle: 'Procurement Lead',
        side: 'Customer',
        roles: ['Billing', 'Procurement'],
      },
      {
        id: 'CON-C-303',
        name: 'Kevin Tran',
        email: 'kevin.tran@cloudbase.com',
        jobTitle: 'Cloud Architect',
        side: 'Customer',
        roles: ['Technical'],
      },
    ],
    billing: {
      nextInvoiceDate: '2026-12-01',
      nextInvoiceAmount: 1_240,
      openBalance: 2_480,
      overdueAmount: 1_240,
      unbilledAmount: 418,
      lastPaymentDate: '2026-10-12',
      lastPaymentAmount: 1_180,
      invoiceCount: 29,
    },
  },
  {
    id: 'CTR-10101',
    name: 'Security assessment — CloudBase Corp',
    customerId: 'CUS-00423',
    status: 'Pending signature',
    type: 'Professional services',
    totalValue: 18_000,
    mrr: 0,
    currency: 'USD',
    poNumber: null,
    term: { startDate: '2027-01-05', endDate: '2027-06-30', months: 6, noticeDays: 0 },
    payment: { frequency: 'Quarterly', terms: 'Net 30', method: 'Invoice', poRequired: true, autoRenew: false, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      {
        id: 'CON-C-301',
        name: 'Thomas Reinhardt',
        email: 'thomas.reinhardt@cloudbase.com',
        jobTitle: 'VP Infrastructure',
        side: 'Customer',
        roles: ['Signatory', 'Technical'],
      },
    ],
    billing: {
      nextInvoiceDate: null,
      nextInvoiceAmount: null,
      openBalance: 0,
      overdueAmount: 0,
      unbilledAmount: 0,
      lastPaymentDate: null,
      lastPaymentAmount: null,
      invoiceCount: 0,
    },
  },
  {
    id: 'CTR-10115',
    name: 'Microsoft 365 — DataSync Ltd',
    customerId: 'CUS-00431',
    status: 'Active',
    type: 'Microsoft Customer Agreement',
    totalValue: 19_680,
    mrr: 820,
    currency: 'USD',
    poNumber: 'PO-DS-0042',
    term: { startDate: '2026-06-01', endDate: '2028-05-31', months: 24, noticeDays: 30 },
    payment: { frequency: 'Annual', terms: 'Net 30', method: 'Invoice', poRequired: true, autoRenew: true, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      RESELLER_BILLING,
      {
        id: 'CON-C-401',
        name: 'Siobhan O’Connell',
        email: 'siobhan@datasync.co.uk',
        jobTitle: 'Operations Director',
        side: 'Customer',
        roles: ['Signatory', 'Billing', 'Technical', 'Procurement'],
      },
    ],
    billing: {
      nextInvoiceDate: '2027-06-01',
      nextInvoiceAmount: 9_840,
      openBalance: 0,
      overdueAmount: 0,
      unbilledAmount: 0,
      lastPaymentDate: '2026-06-03',
      lastPaymentAmount: 9_840,
      invoiceCount: 1,
    },
  },
  {
    id: 'CTR-10128',
    name: 'Global logistics platform licensing — multi-region rollout',
    customerId: 'CUS-00447',
    status: 'Active',
    type: 'Subscription agreement',
    totalValue: 284_400,
    mrr: 3_950,
    currency: 'USD',
    poNumber: 'PO-MLF-2026-000881',
    term: { startDate: '2025-10-01', endDate: '2031-09-30', months: 72, noticeDays: 120 },
    payment: { frequency: 'Quarterly', terms: 'Net 60', method: 'ACH transfer', poRequired: true, autoRenew: true, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      RESELLER_BILLING,
      {
        id: 'CON-C-501',
        name: 'Hiroshi Nakamura',
        email: 'h.nakamura@meridian-lfs.co.jp',
        jobTitle: 'Group CIO',
        side: 'Customer',
        roles: ['Signatory'],
      },
      {
        id: 'CON-C-502',
        name: 'Grace Abernathy-Whitmore',
        email: 'shared.services.ap@meridian-lfs.co.jp',
        jobTitle: 'Shared Services Controller',
        side: 'Customer',
        roles: ['Billing'],
      },
    ],
    billing: {
      nextInvoiceDate: '2027-01-01',
      nextInvoiceAmount: 11_850,
      openBalance: 11_850,
      overdueAmount: 0,
      unbilledAmount: 1_402,
      lastPaymentDate: '2026-10-08',
      lastPaymentAmount: 11_850,
      invoiceCount: 5,
    },
  },
  {
    id: 'CTR-10077',
    name: 'Teams Essentials pilot — Nova Digital',
    customerId: 'CUS-00418',
    status: 'Expired',
    type: 'Subscription agreement',
    totalValue: 3_240,
    mrr: 0,
    currency: 'USD',
    poNumber: null,
    term: { startDate: '2025-04-01', endDate: '2026-03-31', months: 12, noticeDays: 30 },
    payment: { frequency: 'Monthly', terms: 'Net 15', method: 'Credit card', poRequired: false, autoRenew: false, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      {
        id: 'CON-C-201',
        name: 'Elena Fischer',
        email: 'elena.fischer@novadigital.de',
        jobTitle: 'Managing Director',
        side: 'Customer',
        roles: ['Signatory', 'Billing'],
      },
    ],
    billing: {
      nextInvoiceDate: null,
      nextInvoiceAmount: null,
      openBalance: 0,
      overdueAmount: 0,
      unbilledAmount: 0,
      lastPaymentDate: '2026-04-02',
      lastPaymentAmount: 270,
      invoiceCount: 12,
    },
  },
  {
    id: 'CTR-10133',
    name: 'Backup & recovery add-on — DataSync Ltd',
    customerId: 'CUS-00431',
    status: 'Terminated',
    type: 'Managed services',
    totalValue: 5_760,
    mrr: 0,
    currency: 'USD',
    poNumber: 'PO-DS-0051',
    term: { startDate: '2025-09-01', endDate: '2026-08-31', months: 12, noticeDays: 30 },
    payment: { frequency: 'Monthly', terms: 'Net 30', method: 'Invoice', poRequired: true, autoRenew: false, currency: 'USD' },
    contacts: [
      RESELLER_AM,
      {
        id: 'CON-C-401',
        name: 'Siobhan O’Connell',
        email: 'siobhan@datasync.co.uk',
        jobTitle: 'Operations Director',
        side: 'Customer',
        roles: ['Signatory', 'Billing'],
      },
    ],
    billing: {
      nextInvoiceDate: null,
      nextInvoiceAmount: null,
      openBalance: 480,
      overdueAmount: 480,
      unbilledAmount: 0,
      lastPaymentDate: '2026-07-05',
      lastPaymentAmount: 480,
      invoiceCount: 11,
    },
  },
];

// ---- Derived views ----

export interface CustomerGroup {
  customer: Customer;
  contracts: Contract[];
  contractCount: number;
  totalValue: number;
  totalMrr: number;
  openBalance: number;
  overdueAmount: number;
  /** Earliest end date among contracts that are still live. */
  nextRenewal: string | null;
  /** Worst status in the group, for the group-row badge. */
  attention: 'overdue' | 'expiring' | 'pending' | 'none';
}

export function groupByCustomer(contracts: Contract[]): CustomerGroup[] {
  return CUSTOMERS.map((customer) => {
    const own = contracts.filter((c) => c.customerId === customer.id);
    const live = own.filter((c) => c.status === 'Active' || c.status === 'Expiring');
    const renewals = live.map((c) => c.term.endDate).sort();
    const overdueAmount = own.reduce((sum, c) => sum + c.billing.overdueAmount, 0);

    let attention: CustomerGroup['attention'] = 'none';
    if (overdueAmount > 0) attention = 'overdue';
    else if (own.some((c) => c.status === 'Expiring')) attention = 'expiring';
    else if (own.some((c) => c.status === 'Pending signature')) attention = 'pending';

    return {
      customer,
      contracts: own,
      contractCount: own.length,
      totalValue: own.reduce((sum, c) => sum + c.totalValue, 0),
      totalMrr: own.reduce((sum, c) => sum + c.mrr, 0),
      openBalance: own.reduce((sum, c) => sum + c.billing.openBalance, 0),
      overdueAmount,
      nextRenewal: renewals[0] ?? null,
      attention,
    };
  }).filter((group) => group.contractCount > 0);
}

export function getContract(id: string): Contract | undefined {
  return CONTRACTS.find((c) => c.id === id);
}

export function getCustomer(id: string): Customer | undefined {
  return CUSTOMERS.find((c) => c.id === id);
}

export function contactsBySide(contract: Contract, side: ContactSide): ContractContact[] {
  return contract.contacts.filter((c) => c.side === side);
}

// ---- Formatting ----

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string | null): string {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' }).format(
    new Date(`${iso}T00:00:00`),
  );
}

/** Whole days from today to an ISO date; negative when past. */
export function daysUntil(iso: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${iso}T00:00:00`);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}
