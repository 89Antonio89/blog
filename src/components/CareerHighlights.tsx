import { featuredRoles } from "../data/profile";

export function CareerHighlights() {
  return (
    <section
      className="section"
      id="highlights"
      aria-labelledby="highlights-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label">01 / Recent Chapters</span>
            <h2 id="highlights-heading" className="section-title">
              Across mobile reading, smart retail, and EV charging.
            </h2>
          </div>
          <p className="section-intro">
            Three distinct engineering chapters—shipping consumer mobile apps at
            Porto Editora, cloud-to-hardware systems at Reckon.ai, and global EV
            infrastructure at i-charging.
          </p>
        </div>

        <div className="highlights-grid">
          {featuredRoles.map((item) => (
            <article
              key={item.id}
              className={`highlight-card ${item.isCurrent ? "highlight-card--current" : ""}`}
            >
              <div className="highlight-top">
                <div className="highlight-company-wrap">
                  <img
                    src={item.logo}
                    alt={`${item.company} logo`}
                    className="highlight-logo"
                  />
                  <div>
                    <h3 className="highlight-company">{item.company}</h3>
                    <span className="highlight-duration">{item.duration}</span>
                  </div>
                </div>
                {item.badge && (
                  <span className="highlight-badge">{item.badge}</span>
                )}
              </div>

              <h4 className="highlight-role">{item.role}</h4>
              <p className="highlight-summary">{item.summary}</p>

              <ul className="highlight-tags" aria-label={`${item.company} focus`}>
                {item.tags.map((tag) => (
                  <li key={tag} className="highlight-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
