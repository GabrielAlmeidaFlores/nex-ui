import {
  Activity,
  AlertCircle,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Clock3,
  CircleHelp,
  Command,
  FileCheck2,
  FilePlus2,
  FileSignature,
  FileText,
  Filter,
  FolderOpen,
  LayoutDashboard,
  ListFilter,
  LoaderCircle,
  Mail,
  Menu,
  Moon,
  Monitor,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { createElement, type ReactElement, type SVGProps } from "react";

/**
 * Stable Nex UI icon identifiers decoupled from the internal icon vendor.
 */
export type IconName =
  | "activity"
  | "alert-circle"
  | "arrow-down-to-line"
  | "arrow-left"
  | "arrow-right"
  | "arrow-up-right"
  | "bell"
  | "check"
  | "check-check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevrons-up-down"
  | "clock-3"
  | "circle-help"
  | "command"
  | "file-check"
  | "file-plus"
  | "file-signature"
  | "file-text"
  | "filter"
  | "folder-open"
  | "layout-dashboard"
  | "list-filter"
  | "loader-circle"
  | "mail"
  | "menu"
  | "moon"
  | "monitor"
  | "more-horizontal"
  | "plus"
  | "search"
  | "settings"
  | "shield-check"
  | "sparkles"
  | "sun"
  | "users"
  | "workflow"
  | "x";

/**
 * Attributes accepted by the private icon rendering adapter.
 */
export type IconRenderAttributes = Omit<
  SVGProps<SVGSVGElement>,
  "strokeWidth"
> & {
  readonly size?: number | string;
  readonly strokeWidth?: number;
};

const iconComponents = {
  activity: Activity,
  "alert-circle": AlertCircle,
  "arrow-down-to-line": ArrowDownToLine,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  bell: Bell,
  check: Check,
  "check-check": CheckCheck,
  "chevron-down": ChevronDown,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  "chevrons-up-down": ChevronsUpDown,
  "clock-3": Clock3,
  "circle-help": CircleHelp,
  command: Command,
  "file-check": FileCheck2,
  "file-plus": FilePlus2,
  "file-signature": FileSignature,
  "file-text": FileText,
  filter: Filter,
  "folder-open": FolderOpen,
  "layout-dashboard": LayoutDashboard,
  "list-filter": ListFilter,
  "loader-circle": LoaderCircle,
  mail: Mail,
  menu: Menu,
  moon: Moon,
  monitor: Monitor,
  "more-horizontal": MoreHorizontal,
  plus: Plus,
  search: Search,
  settings: Settings2,
  "shield-check": ShieldCheck,
  sparkles: Sparkles,
  sun: Sun,
  users: Users,
  workflow: Workflow,
  x: X,
} satisfies Record<IconName, typeof Activity>;

/**
 * Renders an approved vendor icon through a Nex UI-owned name and prop API.
 *
 * @param name - Stable public icon identifier.
 * @param attributes - Accessible SVG and sizing attributes.
 * @returns The selected icon rendered as an SVG element.
 */
export function renderIcon(
  name: IconName,
  attributes: IconRenderAttributes,
): ReactElement {
  const SelectedIcon = iconComponents[name];

  return createElement(SelectedIcon, attributes);
}
