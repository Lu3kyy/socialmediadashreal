import { PlatformIcon } from "@/components/platform-icon";
import { TrendIndicator } from "@/components/trend-indicator";

type SocialMetricCardProps = {
  platform: "facebook" | "twitter" | "instagram" | "youtube";
  handle: string;
  total: string;
  label: string;
  change: string;
  trend: "up" | "down";
  accent: string;
};

export function SocialMetricCard({
  platform,
  handle,
  total,
  label,
  change,
  trend,
  accent,
}: SocialMetricCardProps) {
  return (
    <article className="social-card" style={{ ["--accent-line" as string]: accent }}>
      <div className="social-handle">
        <PlatformIcon platform={platform} />
        <span>{handle}</span>
      </div>
      <p className="social-value">{total}</p>
      <p className="social-label">{label}</p>
      <TrendIndicator trend={trend} value={change} className="social-delta" />
    </article>
  );
}