"use client";

import { useEffect, useSyncExternalStore } from "react";

import { OverviewCard } from "@/components/overview-card";
import { SocialMetricCard } from "@/components/social-metric-card";
import { ThemeToggle } from "@/components/theme-toggle";

type Theme = "light" | "dark";
type Platform = "facebook" | "twitter" | "instagram" | "youtube";

type SocialMetric = {
  platform: Platform;
  handle: string;
  total: string;
  label: string;
  change: string;
  trend: "up" | "down";
  accent: string;
};

type OverviewMetric = {
  platform: Platform;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
};

const socialMetrics: SocialMetric[] = [
  {
    platform: "facebook",
    handle: "@nathanf",
    total: "1987",
    label: "Followers",
    change: "12 Today",
    trend: "up",
    accent: "linear-gradient(90deg, #198ff5 0%, #198ff5 100%)",
  },
  {
    platform: "twitter",
    handle: "@nathanf",
    total: "1044",
    label: "Followers",
    change: "99 Today",
    trend: "up",
    accent: "linear-gradient(90deg, #1ca0f2 0%, #1ca0f2 100%)",
  },
  {
    platform: "instagram",
    handle: "@realnathanf",
    total: "11k",
    label: "Followers",
    change: "1099 Today",
    trend: "up",
    accent: "linear-gradient(90deg, #fdc468 0%, #df4996 55%, #fd1f5a 100%)",
  },
  {
    platform: "youtube",
    handle: "Nathan F.",
    total: "8239",
    label: "Subscribers",
    change: "144 Today",
    trend: "down",
    accent: "linear-gradient(90deg, #c4032b 0%, #c4032b 100%)",
  },
];

const overviewMetrics: OverviewMetric[] = [
  {
    platform: "facebook",
    label: "Page Views",
    value: "87",
    change: "3%",
    trend: "up",
  },
  {
    platform: "facebook",
    label: "Likes",
    value: "52",
    change: "2%",
    trend: "down",
  },
  {
    platform: "instagram",
    label: "Likes",
    value: "5462",
    change: "2257%",
    trend: "up",
  },
  {
    platform: "instagram",
    label: "Profile Views",
    value: "52k",
    change: "1375%",
    trend: "up",
  },
  {
    platform: "twitter",
    label: "Retweets",
    value: "117",
    change: "303%",
    trend: "up",
  },
  {
    platform: "twitter",
    label: "Likes",
    value: "507",
    change: "553%",
    trend: "up",
  },
  {
    platform: "youtube",
    label: "Likes",
    value: "107",
    change: "19%",
    trend: "down",
  },
  {
    platform: "youtube",
    label: "Total Views",
    value: "1407",
    change: "12%",
    trend: "down",
  },
];

const STORAGE_KEY = "social-dashboard-theme";

function getPreferredTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }

  const storedTheme = window.localStorage.getItem(STORAGE_KEY);
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleThemeChange = () => onStoreChange();

  window.addEventListener("storage", handleThemeChange);
  window.addEventListener("theme-change", handleThemeChange);
  mediaQuery.addEventListener("change", handleThemeChange);

  return () => {
    window.removeEventListener("storage", handleThemeChange);
    window.removeEventListener("theme-change", handleThemeChange);
    mediaQuery.removeEventListener("change", handleThemeChange);
  };
}

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") {
    return "dark";
  }

  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function setDocumentTheme(nextTheme: Theme) {
  document.documentElement.dataset.theme = nextTheme;
  window.localStorage.setItem(STORAGE_KEY, nextTheme);
  window.dispatchEvent(new Event("theme-change"));
}

export function Dashboard() {
  const theme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    if (!document.documentElement.dataset.theme) {
      setDocumentTheme(getPreferredTheme());
    }
  }, []);

  return (
    <main className="dashboard-shell">
      <div className="dashboard-wrapper">
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Social Media Dashboard</h1>
            <p className="dashboard-subtitle">Total Followers: 23,004</p>
          </div>
          <ThemeToggle
            checked={theme === "dark"}
            onToggle={() => setDocumentTheme(theme === "dark" ? "light" : "dark")}
          />
        </header>

        <section className="metrics-grid" aria-label="Follower summary">
          {socialMetrics.map((metric) => (
            <SocialMetricCard key={metric.platform} {...metric} />
          ))}
        </section>

        <section aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="section-title">
            Overview - Today
          </h2>
          <div className="overview-grid">
            {overviewMetrics.map((metric) => (
              <OverviewCard key={`${metric.platform}-${metric.label}`} {...metric} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}