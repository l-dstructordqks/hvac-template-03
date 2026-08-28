type IconName =
  | "phone"
  | "arrow"
  | "check"
  | "snowflake"
  | "wind"
  | "flame"
  | "settings"
  | "pump"
  | "air"
  | "star"
  | "menu"
  | "map"
  | "shield"
  | "clock"
  | "chevron";

type IconProps = {
  name: IconName;
  size?: number;
  strokeWidth?: number;
};

export function Icon({
  name,
  size = 22,
  strokeWidth = 1.8,
}: IconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.08 5.18 2 2 0 0 1 5.06 3h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L9 10.73a16 16 0 0 0 4.27 4.27l1.28-1.28a2 2 0 0 1 2.11-.45c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92Z" />
        </svg>
      );

    case "check":
      return (
        <svg {...common}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "star":
      return (
        <svg {...common} fill="currentColor">
          <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
        </svg>
      );

    case "snowflake":
      return (
        <svg {...common}>
          <path d="M12 2v20M4.93 6 19.07 18M4.93 18 19.07 6M4 12h16" />
          <path d="m8 4 4 4 4-4M8 20l4-4 4 4M2 8l4 4-4 4M22 8l-4 4 4 4" />
        </svg>
      );

    case "wind":
      return (
        <svg {...common}>
          <path d="M3 8h10a3 3 0 1 0-3-3" />
          <path d="M3 12h15a3 3 0 1 1-3 3" />
          <path d="M3 16h7a3 3 0 1 0-3 3" />
        </svg>
      );

    case "flame":
      return (
        <svg {...common}>
          <path d="M12 22c4.42 0 8-3.13 8-7.5 0-3.5-2.2-6.07-4.35-8.5-.73 1.83-1.76 3.12-3.12 4.1.23-3.5-1.2-6.2-4.03-8.1C8.5 6.7 5 9.92 5 14.5 5 18.87 8.58 22 12 22Z" />
        </svg>
      );

    case "settings":
      return (
        <svg {...common}>
          <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
          <path d="m19.4 15 .1.1a2 2 0 0 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4V19a2 2 0 0 1-4 0v-.2a2 2 0 0 0-3.4-1.4l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1A2 2 0 0 0 1.6 11H1.5a2 2 0 0 1 0-4h.1A2 2 0 0 0 3 3.6l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1A2 2 0 0 0 9.2 0H9a2 2 0 0 1 4 0h-.2a2 2 0 0 0 3.4 1.4l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1A2 2 0 0 0 20.4 7h.1a2 2 0 0 1 0 4h-.1a2 2 0 0 0-1 4Z" />
        </svg>
      );

    case "pump":
      return (
        <svg {...common}>
          <path d="M7 21h10M9 17h6M8 17V5a4 4 0 0 1 8 0v12" />
          <path d="M4 9h4M16 9h4M12 1v3" />
        </svg>
      );

    case "air":
      return (
        <svg {...common}>
          <path d="M4 8h11a3 3 0 1 0-3-3" />
          <path d="M4 12h15" />
          <path d="M4 16h8a3 3 0 1 1-3 3" />
        </svg>
      );

    case "shield":
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "map":
      return (
        <svg {...common}>
          <path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z" />
          <path d="M9 3v15M15 6v15" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );

    case "chevron":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );

    case "menu":
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );
  }
}