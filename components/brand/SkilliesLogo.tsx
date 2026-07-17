type SkilliesLogoProps = {
  height?: number;
  product?: string;
  onDark?: boolean;
  className?: string;
};

/** The approved Skillies.AI company lockup. Product names stay outside the art. */
export default function SkilliesLogo({
  height = 28,
  product,
  onDark = false,
  className,
}: SkilliesLogoProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: product ? 10 : 0,
        maxWidth: "100%",
        padding: onDark ? "6px 8px" : undefined,
        borderRadius: onDark ? 8 : undefined,
        background: onDark ? "#FAF6EE" : undefined,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/skillies-logo.png"
        alt="Skillies.AI"
        width={522}
        height={158}
        style={{
          display: "block",
          width: height * (522 / 158),
          height: "auto",
          maxWidth: "100%",
        }}
      />
      {product ? (
        <span
          className="skillies-logo-product"
          style={{
            borderLeft: "1px solid rgba(31,58,46,.2)",
            paddingLeft: 10,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: ".16em",
            textTransform: "uppercase",
            color: "rgba(31,58,46,.58)",
            whiteSpace: "nowrap",
          }}
        >
          {product}
        </span>
      ) : null}
    </span>
  );
}
