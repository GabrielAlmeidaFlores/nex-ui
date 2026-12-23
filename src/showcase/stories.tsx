import { useState, type ReactNode } from "react";

import {
  Badge,
  Button,
  Card,
  CircularProgress,
  EmptyState,
  Icon,
  IconButton,
  LoadingState,
  Popover,
  ProgressBar,
  Skeleton,
  Spinner,
  TextInput,
  ThemeScope,
} from "@/index.js";

/**
 * One real public component example rendered by the standalone gallery.
 */
export interface ComponentStory {
  /** Stable visible story title. */
  readonly title: string;
  /** Renders the public component example. */
  readonly render: () => ReactNode;
}

/**
 * Renders controlled popover behavior for the public Popover component.
 *
 * @returns A trigger and conditionally mounted dialog example.
 */
function PopoverStory() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)} variant="outline">
        Open dialog
      </Button>
      {isOpen ? (
        <Popover
          id="gallery-dialog"
          labelledBy="gallery-dialog-title"
          onClose={() => setIsOpen(false)}
        >
          <div className="galleryDialog">
            <h3 id="gallery-dialog-title">Keyboard-ready dialog</h3>
            <p>Escape closes the dialog and restores focus to its trigger.</p>
            <Button onClick={() => setIsOpen(false)} variant="secondary">
              Close
            </Button>
          </div>
        </Popover>
      ) : null}
    </>
  );
}

/**
 * Renders reusable public component examples without private implementation.
 *
 * @returns The component story catalog.
 */
export const componentStories: readonly ComponentStory[] = [
  {
    title: "Button",
    render: () => (
      <div className="showcaseRow">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button loading loadingLabel="Saving changes">
          Save
        </Button>
      </div>
    ),
  },
  {
    title: "IconButton",
    render: () => (
      <IconButton
        icon="search"
        label="Search"
        loading
        loadingLabel="Searching"
        title="Search"
      />
    ),
  },
  {
    title: "TextInput",
    render: () => (
      <label className="showcaseField">
        Workspace name
        <TextInput defaultValue="Acme Studio" />
      </label>
    ),
  },
  {
    title: "Badge",
    render: () => (
      <div className="showcaseRow">
        <Badge>Draft</Badge>
        <Badge variant="success">Complete</Badge>
        <Badge variant="warning">Review</Badge>
        <Badge variant="danger">Expired</Badge>
        <Badge variant="info">Sent</Badge>
      </div>
    ),
  },
  {
    title: "Card",
    render: () => <Card className="galleryCard">Neutral surface</Card>,
  },
  {
    title: "EmptyState",
    render: () => (
      <EmptyState
        detail="Adjust the search or create a new item."
        icon="filter"
        title="No results"
      />
    ),
  },
  {
    title: "Popover",
    render: () => <PopoverStory />,
  },
  {
    title: "Spinner",
    render: () => <Spinner label="Loading components" size={24} />,
  },
  {
    title: "LoadingState",
    render: () => (
      <LoadingState detail="This can take a moment." label="Loading records" />
    ),
  },
  {
    title: "Skeleton",
    render: () => (
      <div className="showcaseRow">
        <Skeleton height="2rem" width="2rem" shape="circular" />
        <Skeleton height="2rem" width="8rem" />
        <Skeleton height="2rem" width="12rem" shape="text" />
      </div>
    ),
  },
  {
    title: "Progress",
    render: () => (
      <div className="showcaseProgress">
        <ProgressBar label="Example measured progress" value={70} />
        <CircularProgress label="Example measured progress" value={70} />
      </div>
    ),
  },
  {
    title: "Icon",
    render: () => (
      <div className="showcaseRow">
        <Icon name="arrow-right" size={18} />
        <Icon name="file-signature" size={18} />
        <Icon name="shield-check" size={18} />
      </div>
    ),
  },
  {
    title: "Custom theme scope",
    render: () => (
      <ThemeScope
        className="brandScope"
        theme={{
          colors: {
            primary: "#374151",
            "primary-foreground": "#ffffff",
          },
        }}
      >
        <Button>Scoped brand</Button>
      </ThemeScope>
    ),
  },
];
