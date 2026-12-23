import {
  renderIcon,
  type IconName,
  type IconRenderAttributes,
} from "@/adapters/icon-adapter.js";

/**
 * Public SVG icon properties that do not expose vendor-specific icon types.
 */
export interface IconProps extends IconRenderAttributes {
  /** Approved Nex UI icon identifier. */
  readonly name: IconName;
  /** Width and height in CSS pixels or a valid CSS size string. */
  readonly size?: number | string;
}

/**
 * Renders a decorative icon by default or a named image when labelled.
 *
 * @param props - Icon name, size, and standard SVG attributes.
 * @returns The SVG icon with a stable Nex UI-owned API.
 */
export function Icon({ name, size = 16, ...attributes }: IconProps) {
  const isDecorative = attributes["aria-label"] === undefined;

  return renderIcon(name, {
    ...attributes,
    "aria-hidden": isDecorative,
    role: isDecorative ? undefined : "img",
    size,
  });
}
