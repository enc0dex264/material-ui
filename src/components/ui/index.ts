/**
 * Material Studio UI — Canonical Component Exports
 *
 * RULE: All application screens MUST import UI primitives exclusively from
 * "@/components/ui". Do not invent raw <button>, <input>, <select>, or
 * custom styled primitives outside this directory.
 */

export { Icon, type IconProps, type IconSize, type IconTone } from "./Icon";
export {
  ThemeProvider,
  ThemeToggle,
  useTheme,
  type ThemeMode,
} from "./ThemeProvider";
export {
  Button,
  IconButton,
  FAB,
  type ButtonProps,
  type ButtonVariant,
  type ButtonTone,
  type ButtonSize,
  type IconButtonProps,
  type FABProps,
} from "./Button";
export {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  type CardProps,
  type CardVariant,
} from "./Card";
export {
  Badge,
  Chip,
  type BadgeProps,
  type BadgeTone,
  type ChipProps,
} from "./Badge";
export {
  TextField,
  TextArea,
  Select,
  SearchBar,
  PromptComposer,
  type TextFieldProps,
  type TextAreaProps,
  type SelectProps,
  type SelectOption,
  type SearchBarProps,
  type PromptComposerProps,
} from "./Input";
export {
  Switch,
  Checkbox,
  RadioGroup,
  type SwitchProps,
  type CheckboxProps,
  type RadioGroupProps,
  type RadioOption,
} from "./Controls";
export {
  Tabs,
  SegmentedButton,
  Breadcrumbs,
  type TabsProps,
  type TabItem,
  type SegmentedButtonProps,
  type SegmentedOption,
  type BreadcrumbItem,
} from "./Navigation";
export {
  Banner,
  ProgressBar,
  Spinner,
  EmptyState,
  Skeleton,
  Avatar,
  Divider,
  type BannerTone,
} from "./Feedback";
export {
  Dialog,
  SideSheet,
  type DialogProps,
  type SideSheetProps,
} from "./Dialog";
export {
  SnackbarProvider,
  useSnackbar,
  type SnackbarMessage,
} from "./Snackbar";
export {
  MetricCard,
  DataTable,
  type MetricCardProps,
  type DataTableProps,
  type DataTableColumn,
} from "./DataDisplay";
export {
  AppShell,
  type AppShellProps,
  type NavItem,
} from "./AppShell";
