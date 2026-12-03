import type { LucideIcon } from 'lucide-react'
import {
  FilePlus2,
  FolderKanban,
  GitCompareArrows,
  LayoutDashboard,
  ScanSearch,
  Settings,
  ShieldCheck,
} from 'lucide-react'

export type NavigationGroupId = 'workspace' | 'governance'

export interface NavigationItem {
  readonly id: string
  readonly path: string
  readonly label: string
  readonly headerTitle: string
  readonly subtitle: string
  readonly group: NavigationGroupId
  readonly icon: LucideIcon
  readonly milestoneStatus: 'functional-overview' | 'placeholder'
}

export const NAVIGATION_GROUPS: readonly {
  readonly id: NavigationGroupId
  readonly label: string
}[] = [
  { id: 'workspace', label: 'Research Workspace' },
  { id: 'governance', label: 'Platform & Governance' },
] as const

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  {
    id: 'dashboard',
    path: '/',
    label: 'Dashboard',
    headerTitle: 'Research Overview Dashboard',
    subtitle:
      'Illustrative MRI-only baseline status, pending FMISO PET fusion status, and de-identified demonstration cases',
    group: 'workspace',
    icon: LayoutDashboard,
    milestoneStatus: 'functional-overview',
  },
  {
    id: 'new-analysis',
    path: '/analyses/new',
    label: 'New Analysis',
    headerTitle: 'New Analysis Workflow',
    subtitle: 'Planned MRI-only and gated MRI + FMISO PET submission workspace',
    group: 'workspace',
    icon: FilePlus2,
    milestoneStatus: 'placeholder',
  },
  {
    id: 'cases',
    path: '/cases',
    label: 'Cases / History',
    headerTitle: 'Cases & Analysis History',
    subtitle: 'Planned de-identified case registry and chronological analysis records',
    group: 'workspace',
    icon: FolderKanban,
    milestoneStatus: 'placeholder',
  },
  {
    id: 'results',
    path: '/results',
    label: 'Analysis Results',
    headerTitle: 'Analysis Results & Viewer',
    subtitle: 'Planned 2D slice viewer, segmentation overlays, and hierarchical output review',
    group: 'workspace',
    icon: ScanSearch,
    milestoneStatus: 'placeholder',
  },
  {
    id: 'comparison',
    path: '/comparison',
    label: 'Research Comparison',
    headerTitle: 'Research Comparison Workspace',
    subtitle: 'Planned side-by-side MRI-only vs. MRI + FMISO PET experiment evaluation',
    group: 'workspace',
    icon: GitCompareArrows,
    milestoneStatus: 'placeholder',
  },
  {
    id: 'settings',
    path: '/settings',
    label: 'Settings',
    headerTitle: 'Research & Viewer Preferences',
    subtitle: 'Planned user, report, and default viewer preferences',
    group: 'governance',
    icon: Settings,
    milestoneStatus: 'placeholder',
  },
  {
    id: 'admin',
    path: '/admin',
    label: 'Administration',
    headerTitle: 'Platform Administration',
    subtitle: 'Planned role-based access, audit log, and storage governance workspace',
    group: 'governance',
    icon: ShieldCheck,
    milestoneStatus: 'placeholder',
  },
] as const

export function getNavigationItemForPath(pathname: string): NavigationItem | undefined {
  return NAVIGATION_ITEMS.find((item) => item.path === pathname)
}
