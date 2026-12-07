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

// ---- Mock Marketplace Data ----

export type ProductCategory =
  | 'Microsoft 365'
  | 'Azure'
  | 'Dynamics 365'
  | 'Power Platform'
  | 'Security'
  | 'Windows'
  | 'Surface';

export type ProductStatus = 'Available' | 'Coming Soon' | 'Deprecated' | 'Private Preview';

export type LicenseType = 'Subscription' | 'Perpetual' | 'Consumption' | 'Trial';

export interface MarketplaceProduct {
  id: string;
  name: string;
  category: ProductCategory;
  status: ProductStatus;
  licenseType: LicenseType;
  shortDescription: string;
  longDescription: string;
  monthlyPrice: number;
  annualPrice: number;
  currency: string;
  sku: string;
  publisher: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isFeatured: boolean;
  capabilities: string[];
  requirements: string[];
  lastUpdated: string;
}

export interface MarketplaceCategory {
  id: string;
  name: ProductCategory;
  productCount: number;
  icon: string;
}

// ---- Categories ----

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = [
  { id: 'm365', name: 'Microsoft 365', productCount: 24, icon: 'description' },
  { id: 'azure', name: 'Azure', productCount: 156, icon: 'cloud' },
  { id: 'd365', name: 'Dynamics 365', productCount: 18, icon: 'business' },
  { id: 'power', name: 'Power Platform', productCount: 12, icon: 'developer_board' },
  { id: 'security', name: 'Security', productCount: 34, icon: 'security' },
  { id: 'windows', name: 'Windows', productCount: 8, icon: 'computer' },
  { id: 'surface', name: 'Surface', productCount: 15, icon: 'tablet_mac' },
];

// ---- Products ----

export const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = [
  {
    id: 'PRD-M365-BUS-BASIC',
    name: 'Microsoft 365 Business Basic',
    category: 'Microsoft 365',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Business email and cloud storage with web and mobile versions of Office apps.',
    longDescription: 'Get professional email, 1 TB of cloud storage, and web and mobile versions of Word, Excel, PowerPoint, and Outlook. Includes Microsoft Teams for collaboration.',
    monthlyPrice: 6.00,
    annualPrice: 72.00,
    currency: 'USD',
    sku: 'M365-BUS-BASIC',
    publisher: 'Microsoft',
    tags: ['Email', 'Cloud Storage', 'Web Apps', 'Teams'],
    rating: 4.5,
    reviewCount: 1247,
    isNew: false,
    isFeatured: true,
    capabilities: ['Business email (50 GB)', '1 TB OneDrive storage', 'Web & mobile Office apps', 'Microsoft Teams', 'Exchange Online Protection'],
    requirements: ['Internet connection', 'Compatible browser', 'Microsoft account'],
    lastUpdated: '2026-11-15',
  },
  {
    id: 'PRD-M365-BUS-STD',
    name: 'Microsoft 365 Business Standard',
    category: 'Microsoft 365',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Desktop Office apps with business email, cloud storage, and Teams.',
    longDescription: 'Everything in Business Basic, plus desktop versions of Office apps (Word, Excel, PowerPoint, Outlook, Publisher, Access), 1 TB OneDrive, and business email.',
    monthlyPrice: 12.50,
    annualPrice: 150.00,
    currency: 'USD',
    sku: 'M365-BUS-STD',
    publisher: 'Microsoft',
    tags: ['Desktop Apps', 'Email', 'Cloud Storage', 'Teams', 'Publisher', 'Access'],
    rating: 4.7,
    reviewCount: 2156,
    isNew: false,
    isFeatured: true,
    capabilities: ['Desktop Office apps', 'Business email (50 GB)', '1 TB OneDrive storage', 'Microsoft Teams', 'Exchange Online Protection', 'Publisher & Access (PC only)'],
    requirements: ['Windows 10/11 or macOS', 'Internet connection', 'Microsoft account'],
    lastUpdated: '2026-11-15',
  },
  {
    id: 'PRD-M365-BUS-PREM',
    name: 'Microsoft 365 Business Premium',
    category: 'Microsoft 365',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Advanced security and device management with full Office suite.',
    longDescription: 'Everything in Business Standard, plus advanced threat protection, device management with Intune, Azure Information Protection, and Windows 11 Business.',
    monthlyPrice: 22.00,
    annualPrice: 264.00,
    currency: 'USD',
    sku: 'M365-BUS-PREM',
    publisher: 'Microsoft',
    tags: ['Security', 'Device Management', 'Desktop Apps', 'Email', 'Intune', 'Azure AD'],
    rating: 4.8,
    reviewCount: 892,
    isNew: false,
    isFeatured: true,
    capabilities: ['Advanced threat protection', 'Intune device management', 'Azure Information Protection', 'Windows 11 Business', 'Desktop Office apps', 'Business email (50 GB)', '1 TB OneDrive'],
    requirements: ['Windows 10/11 Pro', 'Internet connection', 'Microsoft account'],
    lastUpdated: '2026-11-10',
  },
  {
    id: 'PRD-M365-E3',
    name: 'Microsoft 365 E3',
    category: 'Microsoft 365',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Enterprise-grade productivity with compliance and analytics.',
    longDescription: 'Full Office desktop apps, enterprise email, advanced compliance, eDiscovery, Power BI Pro, and Windows 11 Enterprise. Designed for large organizations.',
    monthlyPrice: 36.00,
    annualPrice: 432.00,
    currency: 'USD',
    sku: 'M365-E3',
    publisher: 'Microsoft',
    tags: ['Enterprise', 'Compliance', 'Analytics', 'Power BI', 'Windows Enterprise'],
    rating: 4.6,
    reviewCount: 567,
    isNew: false,
    isFeatured: false,
    capabilities: ['Full Office desktop apps', 'Enterprise email (100 GB)', 'Unlimited OneDrive', 'Power BI Pro', 'Windows 11 Enterprise', 'Advanced compliance & eDiscovery', 'Azure AD Premium P1'],
    requirements: ['Windows 10/11 Enterprise', 'Internet connection', 'Azure AD tenant'],
    lastUpdated: '2026-10-28',
  },
  {
    id: 'PRD-M365-E5',
    name: 'Microsoft 365 E5',
    category: 'Microsoft 365',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Most comprehensive enterprise plan with advanced security, voice, and analytics.',
    longDescription: 'Everything in E3 plus advanced security (Defender, Cloud App Security), Phone System, Audio Conferencing, Power BI Pro, and advanced analytics with MyAnalytics.',
    monthlyPrice: 57.00,
    annualPrice: 684.00,
    currency: 'USD',
    sku: 'M365-E5',
    publisher: 'Microsoft',
    tags: ['Security', 'Voice', 'Analytics', 'Compliance', 'Defender', 'Cloud App Security'],
    rating: 4.7,
    reviewCount: 423,
    isNew: false,
    isFeatured: false,
    capabilities: ['Microsoft Defender for Office 365', 'Cloud App Security', 'Phone System', 'Audio Conferencing', 'Power BI Pro', 'Advanced eDiscovery', 'Insider Risk Management', 'Windows 11 Enterprise'],
    requirements: ['Windows 10/11 Enterprise', 'Internet connection', 'Azure AD tenant'],
    lastUpdated: '2026-10-28',
  },
  {
    id: 'PRD-AZURE-VM',
    name: 'Azure Virtual Machines',
    category: 'Azure',
    status: 'Available',
    licenseType: 'Consumption',
    shortDescription: 'Scalable, on-demand compute capacity in the cloud.',
    longDescription: 'Deploy Windows or Linux VMs in seconds. Choose from a wide range of sizes optimized for general purpose, compute, memory, storage, and GPU workloads.',
    monthlyPrice: 0,
    annualPrice: 0,
    currency: 'USD',
    sku: 'AZ-VM',
    publisher: 'Microsoft',
    tags: ['Compute', 'IaaS', 'Windows', 'Linux', 'GPU', 'Scalable'],
    rating: 4.6,
    reviewCount: 3421,
    isNew: false,
    isFeatured: true,
    capabilities: ['Per-second billing', 'Wide range of VM sizes', 'Windows & Linux support', 'GPU instances', 'Reserved instances for savings', 'Spot instances for cost optimization'],
    requirements: ['Azure subscription', 'Resource group', 'Virtual network'],
    lastUpdated: '2026-11-20',
  },
  {
    id: 'PRD-AZURE-SQL',
    name: 'Azure SQL Database',
    category: 'Azure',
    status: 'Available',
    licenseType: 'Consumption',
    shortDescription: 'Fully managed, intelligent relational database service.',
    longDescription: 'Build apps faster with a fully managed, intelligent SQL database. Automated backups, patching, and tuning. Hyperscale for massive scale.',
    monthlyPrice: 0,
    annualPrice: 0,
    currency: 'USD',
    sku: 'AZ-SQL',
    publisher: 'Microsoft',
    tags: ['Database', 'PaaS', 'SQL Server', 'Hyperscale', 'Managed Instance'],
    rating: 4.5,
    reviewCount: 1876,
    isNew: false,
    isFeatured: true,
    capabilities: ['Automated backups & patching', 'Intelligent performance tuning', 'Hyperscale tier', 'Managed Instance option', 'Zone redundancy', 'Advanced threat protection'],
    requirements: ['Azure subscription', 'Resource group', 'Server configuration'],
    lastUpdated: '2026-11-18',
  },
  {
    id: 'PRD-AZURE-AK',
    name: 'Azure Kubernetes Service (AKS)',
    category: 'Azure',
    status: 'Available',
    licenseType: 'Consumption',
    shortDescription: 'Managed Kubernetes for deploying and managing containerized apps.',
    longDescription: 'Simplify Kubernetes management with automated upgrades, self-healing, and integrated CI/CD. Serverless and virtual node options available.',
    monthlyPrice: 0,
    annualPrice: 0,
    currency: 'USD',
    sku: 'AZ-AKS',
    publisher: 'Microsoft',
    tags: ['Containers', 'Kubernetes', 'DevOps', 'Serverless', 'CI/CD'],
    rating: 4.4,
    reviewCount: 987,
    isNew: true,
    isFeatured: true,
    capabilities: ['Automated cluster upgrades', 'Self-healing control plane', 'Azure DevOps integration', 'Virtual nodes (serverless)', 'Azure Monitor integration', 'Policy & governance'],
    requirements: ['Azure subscription', 'Container registry', 'kubectl/CLI'],
    lastUpdated: '2026-11-22',
  },
  {
    id: 'PRD-AZURE-AI',
    name: 'Azure AI Services',
    category: 'Azure',
    status: 'Available',
    licenseType: 'Consumption',
    shortDescription: 'Pre-built and customizable AI models for vision, speech, language, and decision.',
    longDescription: 'Add intelligent features to your apps with pre-trained models or customize with your data. Includes Cognitive Services, Machine Learning, and Bot Framework.',
    monthlyPrice: 0,
    annualPrice: 0,
    currency: 'USD',
    sku: 'AZ-AI',
    publisher: 'Microsoft',
    tags: ['AI', 'Machine Learning', 'Cognitive Services', 'Vision', 'Speech', 'Language'],
    rating: 4.6,
    reviewCount: 1543,
    isNew: true,
    isFeatured: true,
    capabilities: ['Computer Vision', 'Speech Services', 'Language Understanding', 'Custom Vision', 'Azure Machine Learning', 'Bot Framework', 'OpenAI Service'],
    requirements: ['Azure subscription', 'Resource group', 'API keys'],
    lastUpdated: '2026-11-25',
  },
  {
    id: 'PRD-D365-SALES',
    name: 'Dynamics 365 Sales',
    category: 'Dynamics 365',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'AI-driven sales force automation to build relationships and close deals.',
    longDescription: 'Accelerate sales with AI-guided insights, relationship analytics, and unified customer data. Includes LinkedIn Sales Navigator integration.',
    monthlyPrice: 95.00,
    annualPrice: 1140.00,
    currency: 'USD',
    sku: 'D365-SALES',
    publisher: 'Microsoft',
    tags: ['CRM', 'Sales', 'AI', 'LinkedIn', 'Analytics'],
    rating: 4.3,
    reviewCount: 678,
    isNew: false,
    isFeatured: false,
    capabilities: ['AI-guided selling', 'Relationship analytics', 'LinkedIn Sales Navigator', 'Sales forecasting', 'Pipeline management', 'Mobile app'],
    requirements: ['Dynamics 365 tenant', 'Security roles', 'Internet connection'],
    lastUpdated: '2026-10-15',
  },
  {
    id: 'PRD-D365-CS',
    name: 'Dynamics 365 Customer Service',
    category: 'Dynamics 365',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Omnichannel customer service with AI-powered insights.',
    longDescription: 'Deliver personalized service across channels with a unified agent workspace. AI-powered insights, knowledge management, and self-service portals.',
    monthlyPrice: 95.00,
    annualPrice: 1140.00,
    currency: 'USD',
    sku: 'D365-CS',
    publisher: 'Microsoft',
    tags: ['Customer Service', 'Omnichannel', 'AI', 'Knowledge Base', 'Self-Service'],
    rating: 4.4,
    reviewCount: 534,
    isNew: false,
    isFeatured: false,
    capabilities: ['Omnichannel engagement', 'Unified agent workspace', 'AI-powered insights', 'Knowledge management', 'Self-service portals', 'Case management'],
    requirements: ['Dynamics 365 tenant', 'Security roles', 'Internet connection'],
    lastUpdated: '2026-10-15',
  },
  {
    id: 'PRD-POWER-BI',
    name: 'Power BI Pro',
    category: 'Power Platform',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Self-service business analytics with rich visualizations.',
    longDescription: 'Create and share interactive reports and dashboards. Connect to hundreds of data sources. Collaborate with colleagues and embed in apps.',
    monthlyPrice: 10.00,
    annualPrice: 120.00,
    currency: 'USD',
    sku: 'PBI-PRO',
    publisher: 'Microsoft',
    tags: ['Analytics', 'Visualization', 'Reports', 'Dashboards', 'Data Connectors'],
    rating: 4.6,
    reviewCount: 2341,
    isNew: false,
    isFeatured: true,
    capabilities: ['Interactive reports', 'Real-time dashboards', '500+ data connectors', 'Collaboration & sharing', 'Mobile apps', 'Embedded analytics', '10 GB model size'],
    requirements: ['Power BI account', 'Internet connection', 'Data sources'],
    lastUpdated: '2026-11-05',
  },
  {
    id: 'PRD-POWER-APPS',
    name: 'Power Apps Premium',
    category: 'Power Platform',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Build custom business apps with low-code/no-code platform.',
    longDescription: 'Create canvas and model-driven apps. Connect to data with 500+ connectors. Use AI Builder for intelligent apps. Run on web and mobile.',
    monthlyPrice: 20.00,
    annualPrice: 240.00,
    currency: 'USD',
    sku: 'PP-APPS-PREM',
    publisher: 'Microsoft',
    tags: ['Low-Code', 'Apps', 'AI Builder', 'Connectors', 'Dataverse'],
    rating: 4.3,
    reviewCount: 1123,
    isNew: false,
    isFeatured: true,
    capabilities: ['Canvas & model-driven apps', '500+ data connectors', 'AI Builder credits', 'Dataverse database', 'Premium connectors', 'Mobile & web runtime'],
    requirements: ['Power Platform environment', 'Dataverse', 'Maker permissions'],
    lastUpdated: '2026-11-05',
  },
  {
    id: 'PRD-POWER-AUTOMATE',
    name: 'Power Automate Premium',
    category: 'Power Platform',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Automate workflows across apps and services.',
    longDescription: 'Create automated workflows between apps and services. RPA for legacy systems. Process mining. AI-powered automation with AI Builder.',
    monthlyPrice: 15.00,
    annualPrice: 180.00,
    currency: 'USD',
    sku: 'PP-AUTO-PREM',
    publisher: 'Microsoft',
    tags: ['Automation', 'RPA', 'Workflows', 'Process Mining', 'AI Builder'],
    rating: 4.4,
    reviewCount: 987,
    isNew: false,
    isFeatured: false,
    capabilities: ['Cloud flows', 'Desktop flows (RPA)', 'Process mining', 'AI Builder credits', 'Premium connectors', 'Unlimited flow runs'],
    requirements: ['Power Platform environment', 'Maker permissions', 'Gateway for on-premises'],
    lastUpdated: '2026-11-05',
  },
  {
    id: 'PRD-SEC-DEFENDER',
    name: 'Microsoft Defender for Cloud',
    category: 'Security',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Cloud-native application protection platform (CNAPP).',
    longDescription: 'Strengthen security posture, protect workloads, and detect threats across multicloud and hybrid environments. Includes CSPM, CWPP, and cloud workload protection.',
    monthlyPrice: 15.00,
    annualPrice: 180.00,
    currency: 'USD',
    sku: 'SEC-DEFENDER',
    publisher: 'Microsoft',
    tags: ['CSPM', 'CWPP', 'Threat Protection', 'Multicloud', 'Compliance'],
    rating: 4.5,
    reviewCount: 756,
    isNew: false,
    isFeatured: true,
    capabilities: ['Cloud Security Posture Management', 'Cloud Workload Protection', 'Threat detection', 'Multicloud support (AWS, GCP)', 'Regulatory compliance', 'Attack path analysis'],
    requirements: ['Azure subscription', 'Connected clouds', 'Permissions'],
    lastUpdated: '2026-11-12',
  },
  {
    id: 'PRD-SEC-SENTINEL',
    name: 'Microsoft Sentinel',
    category: 'Security',
    status: 'Available',
    licenseType: 'Consumption',
    shortDescription: 'Cloud-native SIEM with built-in AI and automation.',
    longDescription: 'Collect, detect, investigate, and respond to threats at cloud scale. Built-in connectors, AI-powered analytics, and SOAR automation.',
    monthlyPrice: 0,
    annualPrice: 0,
    currency: 'USD',
    sku: 'SEC-SENTINEL',
    publisher: 'Microsoft',
    tags: ['SIEM', 'SOAR', 'AI', 'Threat Hunting', 'Log Analytics'],
    rating: 4.6,
    reviewCount: 623,
    isNew: false,
    isFeatured: true,
    capabilities: ['Cloud-native SIEM', 'Built-in AI analytics', 'SOAR automation', '100+ data connectors', 'Threat intelligence', 'Workbooks & dashboards', 'Pay-as-you-go'],
    requirements: ['Azure subscription', 'Log Analytics workspace', 'Data connectors'],
    lastUpdated: '2026-11-10',
  },
  {
    id: 'PRD-SEC-ENTRA',
    name: 'Microsoft Entra ID P2',
    category: 'Security',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Comprehensive identity and access management with advanced protection.',
    longDescription: 'Identity governance, Privileged Identity Management, Identity Protection, and Access Reviews. Secure access for workforce and customers.',
    monthlyPrice: 9.00,
    annualPrice: 108.00,
    currency: 'USD',
    sku: 'SEC-ENTRA-P2',
    publisher: 'Microsoft',
    tags: ['Identity', 'Governance', 'PIM', 'Protection', 'Access Reviews'],
    rating: 4.7,
    reviewCount: 1456,
    isNew: false,
    isFeatured: false,
    capabilities: ['Privileged Identity Management', 'Identity Protection', 'Access Reviews', 'Entitlement Management', 'Conditional Access', 'Risk-based policies'],
    requirements: ['Entra ID tenant', 'Global admin', 'Licenses assigned'],
    lastUpdated: '2026-10-30',
  },
  {
    id: 'PRD-WIN-ENT',
    name: 'Windows 11 Enterprise',
    category: 'Windows',
    status: 'Available',
    licenseType: 'Subscription',
    shortDescription: 'Most secure and productive Windows for enterprise.',
    longDescription: 'Advanced security with Windows Defender, AppLocker, Credential Guard. Comprehensive management with Intune, Autopilot, and Analytics. Long-term servicing channel available.',
    monthlyPrice: 7.00,
    annualPrice: 84.00,
    currency: 'USD',
    sku: 'WIN-ENT',
    publisher: 'Microsoft',
    tags: ['OS', 'Security', 'Management', 'Intune', 'Autopilot', 'LTSC'],
    rating: 4.4,
    reviewCount: 892,
    isNew: false,
    isFeatured: false,
    capabilities: ['Windows Defender Advanced', 'AppLocker', 'Credential Guard', 'Intune management', 'Windows Autopilot', 'Desktop Analytics', 'LTSC option'],
    requirements: ['Windows 10/11 Pro', 'Intune subscription', 'Azure AD'],
    lastUpdated: '2026-10-20',
  },
  {
    id: 'PRD-SURFACE-LAPTOP',
    name: 'Surface Laptop 6 for Business',
    category: 'Surface',
    status: 'Available',
    licenseType: 'Perpetual',
    shortDescription: 'AI-powered laptop with Copilot+ PC experiences.',
    longDescription: 'Built for the era of AI with NPU for local AI processing. All-day battery, premium design, and enterprise-grade security. Intel Core Ultra processors.',
    monthlyPrice: 0,
    annualPrice: 0,
    currency: 'USD',
    sku: 'SUR-LAPTOP-6',
    publisher: 'Microsoft',
    tags: ['Hardware', 'AI PC', 'Copilot+', 'NPU', 'Enterprise'],
    rating: 4.5,
    reviewCount: 234,
    isNew: true,
    isFeatured: true,
    capabilities: ['Intel Core Ultra (Series 2)', 'NPU for AI workloads', 'All-day battery life', 'PixelSense touchscreen', 'Windows Hello', 'Surface Studio Effects', 'Commercial warranty'],
    requirements: ['Windows 11 Pro/Enterprise', 'Internet for AI features'],
    lastUpdated: '2026-11-28',
  },
  {
    id: 'PRD-SURFACE-PRO',
    name: 'Surface Pro 10 for Business',
    category: 'Surface',
    status: 'Available',
    licenseType: 'Perpetual',
    shortDescription: '2-in-1 versatility with AI acceleration.',
    longDescription: 'The most versatile 2-in-1 for business. Detachable keyboard, Surface Slim Pen support, and NPU-powered AI experiences. 5G option available.',
    monthlyPrice: 0,
    annualPrice: 0,
    currency: 'USD',
    sku: 'SUR-PRO-10',
    publisher: 'Microsoft',
    tags: ['Hardware', '2-in-1', 'AI PC', '5G', 'Pen Support'],
    rating: 4.4,
    reviewCount: 189,
    isNew: true,
    isFeatured: true,
    capabilities: ['Intel Core Ultra (Series 2)', 'NPU for AI workloads', '13" PixelSense Flow display', 'Surface Slim Pen support', '5G option', 'Thunderbolt 4', 'Commercial warranty'],
    requirements: ['Windows 11 Pro/Enterprise', 'Internet for AI features'],
    lastUpdated: '2026-11-28',
  },
];

// ---- Status presentation ----

const STATUS_BADGE: Record<ProductStatus, BadgeType> = {
  Available: 'Success',
  'Coming Soon': 'Information',
  Deprecated: 'Default',
  'Private Preview': 'Warning',
};

const LICENSE_BADGE: Record<LicenseType, BadgeType> = {
  Subscription: 'Information',
  Perpetual: 'Default',
  Consumption: 'Success',
  Trial: 'Warning',
};

const STATUS_OPTIONS: ComboboxOption[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'Available', label: 'Available' },
  { value: 'Coming Soon', label: 'Coming Soon' },
  { value: 'Deprecated', label: 'Deprecated' },
  { value: 'Private Preview', label: 'Private Preview' },
];

const CATEGORY_OPTIONS: ComboboxOption[] = [
  { value: 'all', label: 'All categories' },
  ...MARKETPLACE_CATEGORIES.map((c) => ({ value: c.name, label: c.name })),
];

const LICENSE_OPTIONS: ComboboxOption[] = [
  { value: 'all', label: 'All license types' },
  { value: 'Subscription', label: 'Subscription' },
  { value: 'Perpetual', label: 'Perpetual' },
  { value: 'Consumption', label: 'Consumption' },
  { value: 'Trial', label: 'Trial' },
];

const SORT_OPTIONS: ComboboxOption[] = [
  { value: 'featured', label: 'Featured first' },
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'price-asc', label: 'Price (Low to High)' },
  { value: 'price-desc', label: 'Price (High to Low)' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
];

const NUMERIC = { textAlign: 'end', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

// ---- Page ----

export function MarketplacePage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [category, setCategory] = useState('all');
  const [licenseType, setLicenseType] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [menu, setMenu] = useState<{ anchor: HTMLElement; product: MarketplaceProduct } | null>(null);

  const filtersActive = search.trim() !== '' || status !== 'all' || category !== 'all' || licenseType !== 'all';

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    let result = MARKETPLACE_PRODUCTS.filter((p) => {
      if (status !== 'all' && p.status !== status) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (licenseType !== 'all' && p.licenseType !== licenseType) return false;
      if (!term) return true;
      return (
        p.name.toLowerCase().includes(term) ||
        p.id.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term) ||
        p.shortDescription.toLowerCase().includes(term) ||
        p.tags.some((t) => t.toLowerCase().includes(term))
      );
    });

    // Sort
    switch (sortBy) {
      case 'name-asc':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result = [...result].sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        result = [...result].sort((a, b) => (a.monthlyPrice || a.annualPrice) - (b.monthlyPrice || b.annualPrice));
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => (b.monthlyPrice || b.annualPrice) - (a.monthlyPrice || a.annualPrice));
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result = [...result].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime());
        break;
      case 'featured':
      default:
        result = [...result].sort((a, b) => (b.isFeatured === a.isFeatured ? 0 : b.isFeatured ? 1 : -1));
        break;
    }

    return result;
  }, [search, status, category, licenseType, sortBy]);

  const totals = useMemo(
    () => ({
      products: filtered.length,
      categories: new Set(filtered.map((p) => p.category)).size,
      featured: filtered.filter((p) => p.isFeatured).length,
      new: filtered.filter((p) => p.isNew).length,
    }),
    [filtered],
  );

  const clearAll = () => {
    setSearch('');
    setStatus('all');
    setCategory('all');
    setLicenseType('all');
  };

  const kpis = [
    { icon: 'shopping_cart', label: 'Products', value: String(totals.products), tone: 'primary' as const },
    { icon: 'category', label: 'Categories', value: String(totals.categories), tone: 'primary' as const },
    { icon: 'star', label: 'Featured', value: String(totals.featured), tone: 'primary' as const },
    { icon: 'new_releases', label: 'New', value: String(totals.new), tone: 'primary' as const },
  ];

  // Grid view render
  const renderGridView = () => (
    <Box
      component="section"
      aria-label="Product grid"
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)', xl: 'repeat(4, 1fr)' },
      }}
    >
      {filtered.map((product) => (
        <Card key={product.id} sx={{ flexDirection: 'column', height: '100%', position: 'relative' }}>
          {/* Badges */}
          <Box sx={{ position: 'absolute', top: 1, right: 1, display: 'flex', flexDirection: 'column', gap: 0.5, zIndex: 1 }}>
            {product.isNew && (
              <Badge label="New" type="Success" badgeStyle="Toned" size="S" showPrefixIcon prefixIcon="fiber_new" />
            )}
            {product.isFeatured && (
              <Badge label="Featured" type="Information" badgeStyle="Toned" size="S" showPrefixIcon prefixIcon="star" />
            )}
          </Box>

          {/* Category & Status */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 0.5 }}>
            <Badge
              label={product.category}
              type="Default"
              badgeStyle="Toned"
              size="S"
              showPrefixIcon
              prefixIcon={MARKETPLACE_CATEGORIES.find((c) => c.name === product.category)?.icon ?? 'category'}
            />
            <Badge label={product.status} type={STATUS_BADGE[product.status]} badgeStyle="Toned" size="S" />
          </Box>

          {/* Product Name */}
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5, lineHeight: 1.3 }}>
            {product.name}
          </Typography>

          {/* SKU */}
          <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
            SKU: {product.sku} · {product.publisher}
          </Typography>

          {/* Description */}
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.shortDescription}
          </Typography>

          {/* Tags */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}>
            {product.tags.slice(0, 4).map((tag) => (
              <Chip key={tag} size="small" label={tag} variant="outlined" sx={{ height: 24, fontSize: '0.7rem' }} />
            ))}
            {product.tags.length > 4 && (
              <Chip size="small" label={`+${product.tags.length - 4} more`} variant="outlined" sx={{ height: 24, fontSize: '0.7rem' }} />
            )}
          </Box>

          {/* Rating & Price */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 1, borderTop: 1, borderColor: 'divider' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Icon icon="star" size="sm" color="warning" />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {product.rating.toFixed(1)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ({product.reviewCount})
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.25 }}>
              {product.licenseType === 'Consumption' ? (
                <Typography variant="body2" color="text.secondary">Pay-as-you-go</Typography>
              ) : product.licenseType === 'Perpetual' ? (
                <Typography variant="body2" color="text.secondary">One-time purchase</Typography>
              ) : (
                <>
                  <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                    ${product.monthlyPrice.toFixed(2)}/mo
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ${product.annualPrice.toFixed(2)}/yr
                  </Typography>
                </>
              )}
              <Badge label={product.licenseType} type={LICENSE_BADGE[product.licenseType]} badgeStyle="Toned" size="S" />
            </Box>
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', gap: 1, mt: 1.5, pt: 1.5, borderTop: 1, borderColor: 'divider' }}>
            <Button
              label="View Details"
              type="primary"
              size="small"
              fullWidth
              onClick={() => navigate(`/marketplace/${product.id}`)}
            />
            <Tooltip title="More options">
              <IconButton
                size="small"
                aria-label={`Actions for ${product.name}`}
                onClick={(e) => setMenu({ anchor: e.currentTarget, product })}
              >
                <Icon icon="more_vert" />
              </IconButton>
            </Tooltip>
          </Box>
        </Card>
      ))}
    </Box>
  );

  // Table view render
  const renderTableView = () => (
    <TableContainer sx={{ overflowX: 'auto' }}>
      <Table size="small" aria-label="Marketplace products">
        <TableHead>
          <TableRow sx={{ bgcolor: 'background.default' }}>
            <TableCell sx={{ width: 48 }} />
            <TableCell sx={{ fontWeight: 600, minWidth: 280 }}>Product</TableCell>
            <TableCell sx={{ fontWeight: 600, minWidth: 140 }}>Category</TableCell>
            <TableCell sx={{ fontWeight: 600, minWidth: 120 }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 600, minWidth: 120 }}>License</TableCell>
            <TableCell sx={{ fontWeight: 600, ...NUMERIC, minWidth: 120 }}>Monthly</TableCell>
            <TableCell sx={{ fontWeight: 600, ...NUMERIC, minWidth: 120 }}>Annual</TableCell>
            <TableCell sx={{ fontWeight: 600, minWidth: 100 }}>Rating</TableCell>
            <TableCell sx={{ width: 56 }} />
          </TableRow>
        </TableHead>
        <TableBody>
          {filtered.map((product) => (
            <TableRow key={product.id} hover>
              <TableCell />
              <TableCell>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Button
                      label={product.name}
                      type="link"
                      size="small"
                      onClick={() => navigate(`/marketplace/${product.id}`)}
                      sx={{ justifyContent: 'flex-start', textAlign: 'start', p: 0, minWidth: 0 }}
                    />
                    {product.isNew && <Badge label="New" type="Success" badgeStyle="Toned" size="S" />}
                    {product.isFeatured && <Badge label="Featured" type="Information" badgeStyle="Toned" size="S" />}
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    SKU: {product.sku} · {product.publisher}
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Badge
                  label={product.category}
                  type="Default"
                  badgeStyle="Toned"
                  size="S"
                  showPrefixIcon
                  prefixIcon={MARKETPLACE_CATEGORIES.find((c) => c.name === product.category)?.icon ?? 'category'}
                />
              </TableCell>
              <TableCell>
                <Badge label={product.status} type={STATUS_BADGE[product.status]} badgeStyle="Toned" size="S" />
              </TableCell>
              <TableCell>
                <Badge label={product.licenseType} type={LICENSE_BADGE[product.licenseType]} badgeStyle="Toned" size="S" />
              </TableCell>
              <TableCell sx={NUMERIC}>
                {product.licenseType === 'Consumption'
                  ? <Typography variant="body2" color="text.secondary">Pay-as-you-go</Typography>
                  : product.licenseType === 'Perpetual'
                  ? <Typography variant="body2" color="text.secondary">One-time</Typography>
                  : <Typography variant="body2" sx={{ fontWeight: 500 }}>${product.monthlyPrice.toFixed(2)}/mo</Typography>}
              </TableCell>
              <TableCell sx={NUMERIC}>
                {product.licenseType === 'Consumption' || product.licenseType === 'Perpetual'
                  ? <Typography variant="body2" color="text.secondary">—</Typography>
                  : <Typography variant="body2" sx={{ fontWeight: 500 }}>${product.annualPrice.toFixed(2)}/yr</Typography>}
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Icon icon="star" size="sm" color="warning" />
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>{product.rating.toFixed(1)}</Typography>
                  <Typography variant="caption" color="text.secondary">({product.reviewCount})</Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Tooltip title="Product actions">
                  <IconButton
                    size="small"
                    aria-label={`Actions for ${product.name}`}
                    onClick={(e) => setMenu({ anchor: e.currentTarget, product })}
                  >
                    <Icon icon="more_vert" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <AppShell activeItem="Marketplace" searchPlaceholder="Search products, SKUs, categories…">
      {/* Title row */}
      <Box component="section" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Header
          type="H3"
          titleAs="h1"
          title="Marketplace"
          subtitle={`${totals.products} products across ${totals.categories} categories`}
        />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
          <Button label="Export" type="tertiary" size="small" showLeftIcon leftIconName="download" />
          <Button label="Request Product" type="secondary" size="small" showLeftIcon leftIconName="add_shopping_cart" />
          <Button label="Publish Product" type="primary" size="small" showLeftIcon leftIconName="publish" />
        </Box>
      </Box>

      {/* Featured banner */}
      {totals.featured > 0 && (
        <Banner
          type="Information"
          title={`${totals.featured} featured products available`}
          description="Featured products are recommended by Microsoft for most business scenarios."
          actionLabel="View featured"
          onAction={() => setCategory('all')}
          dismissible
        />
      )}

      {/* KPI Summary */}
      <Box
        component="section"
        aria-label="Marketplace totals"
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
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

      {/* Filter bar */}
      <Paper component="section" elevation={0} sx={{ boxShadow: tokens.shadow.productCards, overflow: 'hidden' }}>
        <Box sx={{ p: 2, display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'flex-end' }}>
          <Input
            label="Search marketplace"
            placeholder="Product name, SKU, description, tags…"
            size="small"
            nativeType="search"
            prefixIconName="search"
            type="prefix-suffix"
            value={search}
            onValueChange={(v) => setSearch(String(v ?? ''))}
            onCleared={() => setSearch('')}
            sx={{ flex: '1 1 280px', minWidth: 240 }}
          />
          <Combobox
            label="Category"
            size="sm"
            options={CATEGORY_OPTIONS}
            value={category}
            onValueChange={setCategory}
            fullWidth={false}
            sx={{ minWidth: 180 }}
          />
          <Combobox
            label="Status"
            size="sm"
            options={STATUS_OPTIONS}
            value={status}
            onValueChange={setStatus}
            fullWidth={false}
            sx={{ minWidth: 160 }}
          />
          <Combobox
            label="License Type"
            size="sm"
            options={LICENSE_OPTIONS}
            value={licenseType}
            onValueChange={setLicenseType}
            fullWidth={false}
            sx={{ minWidth: 160 }}
          />
          <Combobox
            label="Sort by"
            size="sm"
            options={SORT_OPTIONS}
            value={sortBy}
            onValueChange={setSortBy}
            fullWidth={false}
            sx={{ minWidth: 160 }}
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
            {category !== 'all' && (
              <Chip size="small" label={`Category: ${category}`} onDelete={() => setCategory('all')} sx={{ bgcolor: 'primary.light' }} />
            )}
            {status !== 'all' && (
              <Chip size="small" label={`Status: ${status}`} onDelete={() => setStatus('all')} sx={{ bgcolor: 'primary.light' }} />
            )}
            {licenseType !== 'all' && (
              <Chip size="small" label={`License: ${licenseType}`} onDelete={() => setLicenseType('all')} sx={{ bgcolor: 'primary.light' }} />
            )}
          </Box>
        )}

        {/* View mode toggle */}
        <Box sx={{ px: 2, pb: 2, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Tooltip title="Grid view">
            <IconButton
              size="small"
              color={viewMode === 'grid' ? 'primary' : 'default'}
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label="Grid view"
            >
              <Icon icon="grid_view" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Table view">
            <IconButton
              size="small"
              color={viewMode === 'table' ? 'primary' : 'default'}
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              aria-label="Table view"
            >
              <Icon icon="table_view" />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Results count */}
        <Box sx={{ px: 2, pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Showing {filtered.length} of {MARKETPLACE_PRODUCTS.length} products
          </Typography>
        </Box>

        {/* Product Grid/Table */}
        {filtered.length === 0 ? (
          <Box sx={{ py: 8, px: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, textAlign: 'center' }}>
            <Icon icon="search_off" size="lg" color="neutral" background="neutral" />
            <Header type="H4" titleAs="h2" title="No products match these filters" />
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
              Try a different search term, or widen the category, status, and license type filters.
            </Typography>
            <Button label="Clear filters" type="link" size="small" onClick={clearAll} />
          </Box>
        ) : viewMode === 'grid' ? (
          renderGridView()
        ) : (
          renderTableView()
        )}
      </Paper>

      {/* Row actions menu */}
      <Menu anchorEl={menu?.anchor ?? null} open={Boolean(menu)} onClose={() => setMenu(null)}>
        <MenuItem
          onClick={() => {
            if (menu) navigate(`/marketplace/${menu.product.id}`);
            setMenu(null);
          }}
        >
          View Details
        </MenuItem>
        <MenuItem onClick={() => setMenu(null)}>Add to Favorites</MenuItem>
        <MenuItem onClick={() => setMenu(null)}>Compare</MenuItem>
        <MenuItem onClick={() => setMenu(null)}>Share</MenuItem>
        <MenuItem onClick={() => setMenu(null)}>Request Trial</MenuItem>
      </Menu>
    </AppShell>
  );
}