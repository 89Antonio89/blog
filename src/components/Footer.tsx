import { profile } from "../data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {year} {profile.name} · {profile.location}
        </span>

        <div className="footer-links">
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.cvPath} download={profile.cvDownloadName}>
            Download CV ↓
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
