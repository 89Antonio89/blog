import {
  educationHistory,
  profile,
  skills,
  workHistory,
} from "../data/profile";

export function Experience() {
  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label">02 / Full Experience &amp; Education</span>
            <h2 id="work-heading" className="section-title">
              Where I’ve built things.
            </h2>
          </div>
        </div>

        <div className="exp-grid">
          <div>
            <h3 className="sub-heading">Work History</h3>
            <div className="ledger">
              {workHistory.map((job) => (
                <article
                  key={`${job.company}-${job.title}-${job.duration}`}
                  className="ledger-item"
                >
                  <img
                    src={job.logo}
                    alt={`${job.company} logo`}
                    className="ledger-logo"
                    loading="lazy"
                  />
                  <div>
                    <div className="ledger-top">
                      <h4 className="ledger-role">{job.title}</h4>
                      <span className="ledger-duration">{job.duration}</span>
                    </div>
                    <p className="ledger-company">{job.company}</p>
                    <p className="ledger-desc">{job.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="sub-heading">Education</h3>
            <div className="edu-list">
              {educationHistory.map((edu) => (
                <div key={edu.title} className="edu-item">
                  <h4 className="edu-title">{edu.title}</h4>
                  <div className="edu-meta">
                    <span>{edu.institution}</span>
                    <span className="ledger-duration">{edu.duration}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="stack-block">
              <h3 className="sub-heading">Core Stack</h3>
              <ul className="stack-list">
                {skills.map((skill) => (
                  <li key={skill} className="stack-item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cv-box">
              <h4 className="cv-box-title">CV &amp; LinkedIn</h4>
              <p className="cv-box-copy">
                Download my PDF resume or check my latest experience and mobile
                work on LinkedIn.
              </p>
              <div className="cv-box-actions">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
