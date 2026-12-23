# Nex UI capability inventory

This inventory maps the master audit's required capabilities to the actual
public API observed in `src/index.ts` and the existing component inventory.
`Implemented` means a public implementation exists; it does not imply the
entire enterprise catalog is complete. The final package quality run, tests,
stories, package verification, and isolated consumer checks passed for the
existing scope.

## Current public catalog

| Capability       | Current evidence                                           | Audit status |
| ---------------- | ---------------------------------------------------------- | ------------ |
| Button           | `src/index.ts`; loading contract and tests                 | IMPLEMENTED  |
| IconButton       | `src/index.ts`; loading contract and tests                 | IMPLEMENTED  |
| Icon             | `src/index.ts`; vendor-independent icon-name API           | IMPLEMENTED  |
| TextInput        | `src/index.ts`; native input/invalid/ref contract          | IMPLEMENTED  |
| Badge            | `src/index.ts`; semantic status variants                   | IMPLEMENTED  |
| Card             | `src/index.ts`; composable surface                         | IMPLEMENTED  |
| EmptyState       | `src/index.ts`; consumer-owned copy/action                 | IMPLEMENTED  |
| Spinner          | `src/index.ts`; accessible/reduced-motion behavior         | IMPLEMENTED  |
| Skeleton         | `src/index.ts`; decorative/reduced-motion behavior         | IMPLEMENTED  |
| LoadingState     | `src/index.ts`; localized caller-owned status              | IMPLEMENTED  |
| ProgressBar      | `src/index.ts`; native determinate/indeterminate semantics | IMPLEMENTED  |
| CircularProgress | `src/index.ts`; clamped determinate progress               | IMPLEMENTED  |
| Popover          | `src/index.ts`; scoped dialog/focus behavior               | IMPLEMENTED  |
| ThemeProvider    | Public export; preference and system resolution            | IMPLEMENTED  |
| ThemeScope       | Public export; scoped theme overrides                      | IMPLEMENTED  |
| ThemeSwitcher    | `src/index.ts`; light/dark/system selection                | IMPLEMENTED  |

## Required capabilities not supplied as public generic APIs

The following names are listed individually to make absence explicit. A
product-specific implementation or native HTML element is not counted as a
reusable Nex UI component unless it provides the required public capability.

| Family                | Implemented                                                                | Not implemented                                                                                                                                                                                                            |
| --------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundations           | Icon                                                                       | Typography, Text, Heading, Label, Caption, VisuallyHidden, Separator, Spacer, Portal                                                                                                                                       |
| Actions               | Button, IconButton                                                         | ButtonGroup, ToggleButton, ToggleButtonGroup, SplitButton, Link, CopyButton, FloatingActionButton                                                                                                                          |
| Inputs                | TextInput                                                                  | TextArea, NumberInput, PasswordInput, SearchInput, MaskedInput, PinInput, InputGroup, EditableText                                                                                                                         |
| Selection             | —                                                                          | Select, MultiSelect, Combobox, Autocomplete, Checkbox, CheckboxGroup, RadioGroup, Switch, Slider, RangeSlider, SegmentedControl, ColorPicker, RatingInput                                                                  |
| Forms                 | —                                                                          | FormField, FormLabel, FieldDescription, FieldError, FieldGroup, FormSection, FormActions, RequiredIndicator                                                                                                                |
| Date and time         | —                                                                          | Calendar, DatePicker, DateRangePicker, TimePicker, DateTimePicker, MonthPicker, YearPicker                                                                                                                                 |
| Files and media       | —                                                                          | FileUploader, FileDropzone, FileList, FilePreview, ImageViewer, Image, Avatar, AvatarGroup                                                                                                                                 |
| Overlays              | Popover                                                                    | Dialog, AlertDialog, ConfirmationDialog, Drawer, Sheet, Tooltip, HoverCard, DropdownMenu, ContextMenu, CommandPalette                                                                                                      |
| Data presentation     | Badge, Card                                                                | Table, DataTable, Pagination, FilterBar, SelectionToolbar, ColumnVisibilityControl, StatusIndicator, Tag, StatCard, Accordion, Collapsible, Timeline, TreeView, DescriptionList, KeyValueList, List, ListItem, VirtualList |
| Feedback              | EmptyState, LoadingState, Spinner, Skeleton, ProgressBar, CircularProgress | Alert, Banner, Toast, NotificationCenter, ErrorState, InlineLoadingIndicator, LoadingOverlay                                                                                                                               |
| Navigation            | —                                                                          | Tabs, Breadcrumb, Sidebar, NavigationMenu, Menubar, Stepper, BottomNavigation                                                                                                                                              |
| Layout                | —                                                                          | Box, Stack, Inline, Flex, Grid, Container, ScrollArea, AspectRatio, ResizablePanel, SplitPane                                                                                                                              |
| Application patterns  | —                                                                          | AppShell, Header, Footer, Toolbar, PageHeader, PageLayout, PageContent, PageSection, SidebarLayout, DashboardLayout, SettingsLayout, ResponsiveNavigationLayout                                                            |
| Charts                | —                                                                          | LineChart, BarChart, AreaChart, PieChart, DonutChart, ScatterChart, Sparkline, ChartLegend, ChartTooltip                                                                                                                   |
| Advanced interactions | —                                                                          | KanbanBoard, DragAndDropList, SortableList, TransferList, InfiniteScroll, Carousel, SearchCommand, CodeBlock, JsonViewer                                                                                                   |
| Theme/configuration   | ThemeProvider, ThemeSwitcher, ThemeScope                                   | LocaleProvider, DirectionProvider, IconProvider, OverlayProvider                                                                                                                                                           |

`Spinner` can be composed inline, but there is no separate
`InlineLoadingIndicator` public contract. The library has no generic `Dialog`
or `DataTable`; NexSignVault's product dialogs/table do not satisfy those
library requirements. `ThemeScope` is implemented without portal inheritance;
portal behavior remains absent.

## Readiness and verification gaps

- The current 16 public capabilities have implementation, tests, and
  documentation; Nex UI package stories/gallery cover the existing scope.
- The prior `pnpm quality` run passed 52 unit tests, four browser tests,
  package verification, and isolated-consumer verification. Coverage was
  96.33% lines, 89.75% branches, 98.14% functions, and 96.33% statements.
- No Storybook production-build script was identified. A full Storybook build
  is therefore not reported as passing.
- Missing capabilities have no public exports, component tests, stories,
  accessibility/theme verification, or independent consumer evidence.
- This catalog is not a design specification for implementing every named
  component. Each future tranche needs explicit API/behavior criteria and
  must avoid placeholders or redundant name-only components.

## Result

The existing primitives are a tested foundation, but the required future
application catalog is materially incomplete. Nex UI component-library
readiness is `NOT_IMPLEMENTED` against the master audit's full scope.
