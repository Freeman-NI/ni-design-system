/**
 * NIButton — National Instruments design-system button.
 *
 * Encodes the button rules from DESIGN.md §6:
 *   - primary   → NI Green (#03B585) fill, white text, darken ~6% L on hover
 *   - secondary → white fill, Forest-Green outline
 *   - cta       → Power / Bright Green (web-only, high-contrast Commercialize)
 *   - min hit target 44px, radius 8px, Founders Grotesk label
 *
 * Uses CSS custom properties from colors_and_type.css — never hard-code hex.
 */
import React from "react";

type NIButtonVariant = "primary" | "secondary" | "cta";

export interface NIButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: NIButtonVariant;
  /** Render the label in Space Mono uppercase (data/utility contexts). */
  mono?: boolean;
}

const base: React.CSSProperties = {
  minHeight: 44,
  padding: "12px 22px",
  borderRadius: "var(--radius-sm, 8px)",
  border: 0,
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
  lineHeight: 1,
  transition: "background var(--dur-fast, 150ms) var(--ease-brand, ease)",
};

const variants: Record<NIButtonVariant, React.CSSProperties> = {
  primary: { background: "var(--accent, #03B585)", color: "#fff" },
  secondary: {
    background: "var(--surface, #fff)",
    color: "var(--accent-strong, #044123)",
    border: "1px solid var(--accent-strong, #044123)",
  },
  cta: { background: "var(--cta)", color: "var(--ni-forest-green, #044123)" },
};

export function NIButton({
  variant = "primary",
  mono = false,
  style,
  children,
  ...rest
}: NIButtonProps) {
  const font = mono
    ? {
        fontFamily: "var(--font-mono)",
        textTransform: "uppercase" as const,
        letterSpacing: "0.06em",
      }
    : { fontFamily: "var(--font-body)" };

  return (
    <button
      {...rest}
      style={{ ...base, ...variants[variant], ...font, ...style }}
      onMouseEnter={(e) => {
        if (variant === "primary")
          e.currentTarget.style.background = "var(--accent-hover)";
        rest.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (variant === "primary")
          e.currentTarget.style.background = "var(--accent, #03B585)";
        rest.onMouseLeave?.(e);
      }}
    >
      {children}
    </button>
  );
}

export default NIButton;
