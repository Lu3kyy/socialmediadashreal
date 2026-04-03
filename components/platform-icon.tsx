type Platform = "facebook" | "twitter" | "instagram" | "youtube";

type PlatformIconProps = {
  platform: Platform;
};

export function PlatformIcon({ platform }: PlatformIconProps) {
  if (platform === "facebook") {
    return (
      <span className="platform-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="5" fill="#178FF5" />
          <path
            d="M13.68 20V12.7H16.13L16.5 9.86H13.68V8.05C13.68 7.23 13.9 6.67 15.08 6.67H16.6V4.12C15.86 4.04 15.11 4 14.36 4C12.14 4 10.62 5.38 10.62 7.92V9.86H8.5V12.7H10.62V20H13.68Z"
            fill="white"
          />
        </svg>
      </span>
    );
  }

  if (platform === "twitter") {
    return (
      <span className="platform-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M22 5.92C21.28 6.25 20.5 6.46 19.69 6.56C20.52 6.07 21.15 5.29 21.45 4.37C20.67 4.83 19.81 5.17 18.9 5.34C18.16 4.56 17.11 4.08 15.97 4.08C13.73 4.08 11.93 5.97 12.28 8.17C8.93 8 5.96 6.39 3.97 3.94C2.91 5.75 3.42 8.13 5.21 9.3C4.56 9.28 3.95 9.1 3.42 8.81C3.38 10.68 4.72 12.42 6.64 12.8C6.08 12.95 5.47 12.99 4.87 12.88C5.38 14.46 6.87 15.61 8.62 15.64C6.94 16.95 4.82 17.53 2.74 17.28C4.5 18.41 6.6 19.08 8.87 19.08C16.06 19.08 20.12 13.01 19.87 7.56C20.66 6.99 21.34 6.27 22 5.92Z"
            fill="#1DA1F2"
          />
        </svg>
      </span>
    );
  }

  if (platform === "instagram") {
    return (
      <span className="platform-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="6" fill="url(#instagram-gradient)" />
          <path
            d="M12 7.4C9.46 7.4 7.4 9.46 7.4 12C7.4 14.54 9.46 16.6 12 16.6C14.54 16.6 16.6 14.54 16.6 12C16.6 9.46 14.54 7.4 12 7.4ZM12 15.02C10.33 15.02 8.98 13.67 8.98 12C8.98 10.33 10.33 8.98 12 8.98C13.67 8.98 15.02 10.33 15.02 12C15.02 13.67 13.67 15.02 12 15.02ZM17.15 7.22C17.15 7.82 16.67 8.3 16.07 8.3C15.47 8.3 14.99 7.82 14.99 7.22C14.99 6.62 15.47 6.14 16.07 6.14C16.67 6.14 17.15 6.62 17.15 7.22ZM20.22 8.32C20.15 6.83 19.81 5.5 18.72 4.41C17.63 3.32 16.3 2.98 14.81 2.91C13.28 2.82 10.72 2.82 9.19 2.91C7.7 2.98 6.37 3.32 5.28 4.41C4.19 5.5 3.85 6.83 3.78 8.32C3.69 9.85 3.69 12.41 3.78 13.94C3.85 15.43 4.19 16.76 5.28 17.85C6.37 18.94 7.7 19.28 9.19 19.35C10.72 19.44 13.28 19.44 14.81 19.35C16.3 19.28 17.63 18.94 18.72 17.85C19.81 16.76 20.15 15.43 20.22 13.94C20.31 12.41 20.31 9.85 20.22 8.32ZM18.34 15.75C18.02 16.56 17.4 17.18 16.59 17.5C15.37 17.98 12.48 17.87 12 17.87C11.52 17.87 8.62 17.98 7.41 17.5C6.6 17.18 5.98 16.56 5.66 15.75C5.18 14.53 5.29 11.64 5.29 11.16C5.29 10.68 5.18 7.78 5.66 6.57C5.98 5.76 6.6 5.14 7.41 4.82C8.63 4.34 11.52 4.45 12 4.45C12.48 4.45 15.38 4.34 16.59 4.82C17.4 5.14 18.02 5.76 18.34 6.57C18.82 7.79 18.71 10.68 18.71 11.16C18.71 11.64 18.82 14.54 18.34 15.75Z"
            fill="white"
          />
          <defs>
            <linearGradient id="instagram-gradient" x1="2.5" y1="22" x2="21.5" y2="2.25" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDC468" />
              <stop offset="0.5" stopColor="#DF4996" />
              <stop offset="1" stopColor="#FD1F5A" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    );
  }

  return (
    <span className="platform-icon" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="6" fill="#C4032B" />
        <path d="M10 9.25L15.25 12L10 14.75V9.25Z" fill="white" />
      </svg>
    </span>
  );
}