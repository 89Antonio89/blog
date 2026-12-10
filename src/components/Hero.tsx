import { profile } from "../data/profile";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-rule" aria-hidden="true" />
            <span className="mono-label">
              {profile.location} · {profile.currentCompany}
            </span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {profile.headlinePrefix}{" "}
            <em>{profile.headlineItalic}</em>.
          </h1>

          <p className="hero-bio">{profile.bio}</p>

          <div className="hero-actions">
            <a
              href={profile.cvPath}
              download={profile.cvDownloadName}
              className="btn-primary"
            >
              Download CV <span aria-hidden="true">↓</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="link-subtle"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-subtle"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>

            <a href={`mailto:${profile.email}`} className="link-subtle">
              Email
            </a>
          </div>
        </div>

        <figure className="hero-portrait-wrap" style={{ margin: 0 }}>
          <div className="portrait-frame">
            <img
              src={profile.portrait}
              alt="Portrait of António Gonçalo"
              className="portrait-img"
            />
            <figcaption className="portrait-caption">
              <span>{profile.shortName}</span>
              <span>41.1579° N, 8.6291° W</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
