/**
 * NIProductCard — product card following the NI Product-Specific-UI rules
 * (DESIGN.md §6 + "Product Specific UI"):
 *   - outer container gets the corner radius; inner screen/media stays SHARP
 *   - white or NI Pale-Green ground; Silver hairline border; soft shadow
 *   - kicker in NI Green Space Mono; title in Financier Display
 *   - spec table uses tabular Space Mono numerics, no zebra striping
 */
import React from "react";

export interface NIProductSpec {
  label: string;
  value: string;
}

export interface NIProductCardProps {
  kicker: string;
  name: string;
  description: string;
  /** Media node (abstracted UI / render). Kept sharp-cornered by design. */
  media?: React.ReactNode;
  specs?: NIProductSpec[];
  onSelect?: () => void;
}

export function NIProductCard({
  kicker,
  name,
  description,
  media,
  specs = [],
  onSelect,
}: NIProductCardProps) {
  return (
    <article
      onClick={onSelect}
      style={{
        border: "1px solid var(--border, #C9CCCB)",
        borderRadius: "var(--radius-lg, 16px)",
        overflow: "hidden",
        background: "var(--surface, #fff)",
        boxShadow: "var(--shadow-sm)",
        cursor: onSelect ? "pointer" : "default",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Inner media stays sharp-angled per the Product-Specific-UI rule. */}
      <div
        style={{
          background: "var(--surface-alt, #CCDCC8)",
          minHeight: 132,
          display: "grid",
          placeItems: "center",
          color: "var(--accent-strong, #044123)",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          textTransform: "uppercase",
        }}
      >
        {media ?? "abstracted UI"}
      </div>

      <div style={{ padding: 18 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--accent, #03B585)",
          }}
        >
          {kicker}
        </span>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 22,
            margin: "6px 0 4px",
          }}
        >
          {name}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.5, margin: 0, color: "var(--fg)" }}>
          {description}
        </p>

        {specs.length > 0 && (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: 12,
              fontSize: 13,
            }}
          >
            <tbody>
              {specs.map((s) => (
                <tr key={s.label}>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "8px 6px",
                      borderBottom: "1px solid var(--divider, #E4E7E5)",
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      textTransform: "uppercase",
                      color: "var(--muted, #5B615D)",
                      fontWeight: 400,
                    }}
                  >
                    {s.label}
                  </th>
                  <td
                    style={{
                      textAlign: "right",
                      padding: "8px 6px",
                      borderBottom: "1px solid var(--divider, #E4E7E5)",
                      fontFamily: "var(--font-mono)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {s.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </article>
  );
}

export default NIProductCard;
