import PageMeta from "../components/PageMeta"
export default function Contact() {
  return (
   <>
    <PageMeta
    title="Contact GAP2IT — Ask us anything"
    description="Have questions about GAP2IT, the free Starter Pack or our practical BA and QA program? Contact us directly. No sales pitch, just honest answers."
    />
 <section className="hero" aria-labelledby="contact-heading">
    <div className="container-narrow">
      <nav aria-label="Breadcrumb" className="breadcrumb-soft">
        <a href="/">Home</a>
        <span className="sep" aria-hidden="true">›</span>
        <span className="current">Contact</span>
      </nav>

      <div className="eyebrow-pill">
        <span className="dot" aria-hidden="true"></span>
        We reply to every message
      </div>

      <h1 id="contact-heading">
        Got a question?<br />
        <span className="accent">Just ask.</span>
      </h1>

      <p className="lead mt-3 mb-0 contact-intro">
        No sales pitch. No automated reply. A real person reads every
        message and responds — usually within 24 hours.
      </p>
    </div>
  </section>

  <section className="section section-alt" aria-labelledby="reach-heading">
    <div className="container-narrow">
      <p className="section-label">Get in touch</p>
      <h2 className="section-title" id="reach-heading">
        How to reach us
      </h2>

      <div className="row g-3 mb-5">


        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
            <div className="contact-icon">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="content-card-subheading">
              Email
            </div>
            <p className="sp-hint mb-3">
              The best way to reach us. We read every message and reply
              personally — usually within 24 hours, always without
              a sales pitch.
            </p>
            <a href="mailto:contact@gap2it.com" className="contact-email">
                contact@gap2it.com
            </a>
          </div>
        </div>


        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
            <div className="contact-icon">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
           <div className="content-card-subheading">
              What to include
            </div>
            <p className="sp-hint mb-3">
              You don't need to have it all figured out. Just tell us
              where you are right now — that's enough to start.
            </p>
           <ul className="check-list contact-check-list">
              <li>What you're currently doing (work, study, or between things)</li>
              <li>What drew you to BA or QA — or if you're still not sure</li>
              <li>Any specific question you have</li>
            </ul>
          </div>
        </div>

      </div>


     <div className="card-surface p-4 mb-5 content-card-accent">
        <div className="content-card-subheading">
          Already in the program?
        </div>
        <p className="sp-hint mb-0">
          Learner support during the program runs through your private
          student portal — shared after A0 onboarding. For anything
          urgent before then, email us directly and we'll sort it out.
        </p>
      </div>


      <p className="section-label">Before you write</p>
      <h3 className="section-title contact-questions-heading">
        Most common questions — quick answers
        </h3>

      <div className="row g-2 mb-5">
        <div className="col-md-6">
          <div className="card-surface p-3 h-100">
            <div className="contact-question-title">
              Is the Starter Pack really free?
            </div>
            <p className="sp-hint mb-0 contact-question-answer">
              Yes. No login, no email, no payment. Ever.
              <a href="/#choose">Start here.</a>
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-3 h-100">
            <div className="contact-question-title">
              Do I need IT experience to apply?
            </div>
           <p className="sp-hint mb-0 contact-question-answer">
              No. Curiosity and consistency are enough.
              <a href="/faq.html">See the full FAQ.</a>
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-3 h-100">
           <div className="contact-question-title">
              How much does the program cost?
            </div>
           <p className="sp-hint mb-0 contact-question-answer">
              The core program costs $2,500 AUD, with payment plans available. Reduced-fee places may be offered where cost is a genuine barrier.
              Email us if you'd like to discuss it first.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-3 h-100">
            <div className="contact-question-title">
              I'm not in Australia — can I join?
            </div>
            <p className="sp-hint mb-0 contact-question-answer">
              Yes. The program has worked in the US, Jamaica, and Mexico.
              <a href="/faq.html#concerns">More in the FAQ.</a>
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>


  <div className="footer-cta">
    <div className="container-narrow text-center">
      <p>
        Not ready to reach out yet? Start with the free Starter Pack —
        no login, no pressure, 20–40 minutes.
      </p>
      <a href="/#choose" className="btn-brand">Start Free</a>
    </div>
  </div>
</>);
}