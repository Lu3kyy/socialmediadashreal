import { PlatformIcon } from "@/components/platform-icon";
import { TrendIndicator } from "@/components/trend-indicator";

type OverviewCardProps = {
  platform: "facebook" | "twitter" | "instagram" | "youtube";
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

export function OverviewCard({
  platform,
  label,
  value,
  change,
  trend,
}: OverviewCardProps) {
  return (
    <article className="overview-card">
      <div className="overview-card-header">
        <span className="overview-label">{label}</span>
        <PlatformIcon platform={platform} />
      </div>
      <div className="overview-card-footer">
        <p className="overview-value">{value}</p>
        <TrendIndicator trend={trend} value={change} className="overview-delta" />
      </div>
    </article>
  );
}