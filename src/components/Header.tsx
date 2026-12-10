import { useEffect, useState } from "react";
import { profile } from "../data/profile";

function getPortoTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: profile.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function Header() {
  const [portoTime, setPortoTime] = useState<string>(getPortoTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPortoTime(getPortoTime());
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <div className="header-brand">
          <a href="#top" className="brand-name">
            {profile.name}
          </a>
          <span className="brand-time" aria-label="Local time in Porto">
            Porto · {portoTime}
          </span>
        </div>

        <nav className="header-nav" aria-label="Primary">
          <a href="#highlights" className="nav-link">
            Highlights
          </a>
          <a href="#work" className="nav-link">
            Experience
          </a>
          <a href="#frames" className="nav-link nav-link-hide-xs">
            Frames
          </a>
          <a href="#qa" className="nav-link">
            About
          </a>
          <a
            href={profile.cvPath}
            download={profile.cvDownloadName}
            className="nav-link-cv"
          >
            CV ↓
          </a>
        </nav>
      </div>
    </header>
  );
}
