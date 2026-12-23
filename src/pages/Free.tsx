import PageMeta from "../components/PageMeta"
import ResourceCard from '../components/ResourceCard';
import { resources } from '../config/resources';
export default function Free() {
  return (
   <>
   <PageMeta
        title="Free IT Career Starter Resources — No Login Required"
        description="Free IT Career starter resources you can use immediately — quick references, resume fixes, accessibility checklists, and more. No login. No email. No pressure."
      />
        <section className="section" aria-labelledby="free-heading">
    <div className="container-narrow">

      <nav aria-label="Breadcrumb" className="breadcrumb-soft">
        <a href="/">Home</a>
        <span className="sep" aria-hidden="true">›</span>
        <span className="current">Free Resources</span>
      </nav>

      <div className="eyebrow-pill">
        <span className="dot" aria-hidden="true"></span>
        Free · No login · No email required
      </div>

      <h1 id="free-heading">
        Take these with you.<br />
        <span className="accent">No strings attached.</span>
      </h1>

      <p className="lead mt-3 mb-2 content-intro">
        These resources are useful whether you ever apply to the program or not.
        Download them, share them, use them this week.
      </p>
      <p className="free-intro-note">
        Max spent 26 years learning this. He gives it away because lighting
        the path costs him nothing and helps someone enormously.
      </p>
    </div>
  </section>

  <section className="section-tight section-alt" aria-labelledby="downloads-heading">
    <div className="container-narrow">
      <p className="section-label">Free downloads</p>
      <h2 className="section-title" id="downloads-heading">Five practical resources</h2>

<div className="row g-3 mb-4">
  {resources.map((resource) => (
    <div className="col-md-6" key={resource.id}>
      <ResourceCard resource={resource} />
    </div>
  ))}
</div>

    </div>
  </section>
<section
  className="section"
  aria-labelledby="jobhunt-heading"
>
  <div className="container-narrow">
    <p className="section-label">Looking for work?</p>

    <h2 className="section-title" id="jobhunt-heading">
      Practical job-hunting advice. Free.
    </h2>

    <p className="free-description">
      Already looking for work? I've put together practical advice
      on applications, résumés, interviews and finding opportunities.
      No signup, no sales pitch.
    </p>

    <a href="/jobhunt.html" className="btn-ghost">
      Read the job-hunting guide →
    </a>
  </div>
</section>
  <section className="section" aria-labelledby="about-free-heading">
    <div className="container-narrow">
      <p className="section-label">Want to go further?</p>
      <h2 className="section-title" id="about-free-heading">
        The Starter Pack is free too — and it's hands-on.
      </h2>

      <div className="row g-4 align-items-center">
        <div className="col-md-7">
          <p className="free-description">
            Beyond these downloads there's a free Starter Pack — a short,
            practical taste of what BA and QA work actually feels like.
            No login. No payment. 20–40 minutes.
          </p>
          <ul className="check-list mb-4">
            <li>Business Analysis and Systems Testing explained in plain English</li>
            <li>A real hands-on activity — write acceptance criteria, log defects</li>
            <li>Resume and interview foundations you can use immediately</li>
            <li>A clear map of what comes next if you want to go further</li>
          </ul>
          <div className="d-flex flex-wrap gap-3">
            <a href="/door-new-to-tech.html" className="btn-brand">
              I'm new to technology
            </a>
            <a href="/door-tech-comfortable.html" className="btn-ghost">
              I'm comfortable with technology
            </a>
          </div>
        </div>
        <div className="col-md-5">
          <div className="card-surface p-4 text-center">
            <div className="free-stat-number mb-1">20–40</div>
            <div className="free-stat-label">
              minutes to complete
            </div>
            <div className="free-stat-number mb-1">0</div>
            <div className="free-stat-label">
              prior experience needed
            </div>
            <div className="free-stat-number mb-1">5</div>
            <div className="free-stat-label">
              free resources to take away
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div className="footer-cta">
    <div className="container-narrow">
      <p>
        Not ready for the full program? That's completely fine.
        Come back when you are — the resources stay here and the
        doors stay open.
      </p>
      <div className="d-flex flex-wrap gap-3 justify-content-center">
        <a href="/apply.html" className="btn-brand">Apply to the program</a>
        <a href="/contact.html" className="btn-ghost">Ask a question first</a>
      </div>
    </div>
  </div>
      </>
  );
}