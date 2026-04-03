type TrendIndicatorProps = {
  trend: "up" | "down";
  value: string;
  className: string;
};

export function TrendIndicator({ trend, value, className }: TrendIndicatorProps) {
  const isPositive = trend === "up";

  return (
    <span className={`${className} ${isPositive ? "delta-positive" : "delta-negative"}`}>
      <svg width="8" height="4" viewBox="0 0 8 4" fill="none" aria-hidden="true">
        {isPositive ? (
          <path d="M4 0L8 4H0L4 0Z" fill="currentColor" />
        ) : (
          <path d="M4 4L0 0H8L4 4Z" fill="currentColor" />
        )}
      </svg>
      <span>{value}</span>
    </span>
  );
}