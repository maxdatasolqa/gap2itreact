export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <nav className="navbar navbar-expand-md navbar-custom fixed-top" aria-label="Main navigation">
        <div className="container-wide d-flex align-items-center justify-content-between w-100">
          <a className="navbar-brand me-4" href="/">GAP2IT</a>
          <button className="navbar-toggler border-0 ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon" /></button>
          <div className="collapse navbar-collapse flex-grow-0" id="mainNav">
            <ul className="navbar-nav align-items-md-center gap-md-1 ms-auto">
              <li className="nav-item"><a className="nav-link px-3" href="/about.html">About</a></li>
              <li className="nav-item"><a className="nav-link px-3" href="/program.html">Program</a></li>
              <li className="nav-item"><a className="nav-link px-3" href="/faq.html">FAQ</a></li>
              <li className="nav-item"><a className="nav-link px-3" href="/contact.html">Contact</a></li>
              <li className="nav-item ms-2"><a className="btn-brand" href="/free.html">Start Free</a></li>
            </ul>
          </div>
        </div>
      </nav>
      <main id="main">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="container-narrow">
            <div className="eyebrow-pill"><span className="dot" aria-hidden="true" /> 240+ BA and QA roles on Seek Australia — this month</div>
            <h1 id="hero-heading">The jobs exist.<br /><span className="accent">We help you become ready for them.</span></h1>
            <p className="lead mt-3 mb-2">GAP2IT helps migrants, career changers, and people new to tech move from confusion to job-ready — with practical skills, real portfolio evidence, and interview confidence.</p>
            <p className="lead mb-4">No IT degree required. No local experience required.<br /><em>Just the willingness to learn properly.</em></p>
            <div className="d-flex flex-wrap gap-3"><a href="/free.html" className="btn-brand">Start free — no login needed</a><a href="/program.html" className="btn-ghost">See the full program</a></div>
          </div>
        </section>
        <section aria-label="Program statistics" className="section-tight"><div className="container-narrow"><div className="proof-strip">
          <div><div className="proof-num">20+</div><div className="proof-label">people helped into IT roles</div></div>
          <div><div className="proof-num">26</div><div className="proof-label">years in IT delivery</div></div>
          <div><div className="proof-num">6–8</div><div className="proof-label">weeks to job ready</div></div>
          <div><div className="proof-num">0</div><div className="proof-label">prior IT experience needed</div></div>
        </div></div></section>
        <section className="section section-alt" aria-labelledby="fears-heading"><div className="container-narrow">
          <p className="section-label">Who this is for</p><h2 className="section-title" id="fears-heading">Does any of this sound familiar?</h2>
          <div className="row g-3">
            <div className="col-md-4"><div className="fear-card h-100"><div className="fear-label">Migrants</div><p className="fear-q">"I have the skills. But every job says local experience required."</p><p className="fear-a">We help you build Australian-style evidence from scratch — real outputs, real tools, a portfolio you can show.</p></div></div>
            <div className="col-md-4"><div className="fear-card h-100"><div className="fear-label">Career changers</div><p className="fear-q">"Am I too late to switch? Will they take me seriously?"</p><p className="fear-a">Every person we've placed came from somewhere different. Accounting, hospitality, retail, teaching. Age is not the barrier.</p></div></div>
            <div className="col-md-4"><div className="fear-card h-100"><div className="fear-label">AI anxious</div><p className="fear-q">"Will AI replace this job before I even get started?"</p><p className="fear-a">AI still needs humans who can think clearly, ask the right questions, and spot what's wrong. That's exactly what we teach.</p></div></div>
          </div>
        </div></section>
        <section className="section" aria-labelledby="how-heading"><div className="container-narrow">
          <p className="section-label">How it works</p><h2 className="section-title" id="how-heading">Four steps. No jargon.</h2>
          <div className="row g-3">
            <div className="col-sm-6 col-lg-3"><div className="method-step h-100"><div className="step-num" aria-hidden="true">1</div><div className="step-title">Start free</div><p className="step-desc">Explore Business Analysis and Systems Testing in plain English. No login, no payment.</p></div></div>
            <div className="col-sm-6 col-lg-3"><div className="method-step h-100"><div className="step-num" aria-hidden="true">2</div><div className="step-title">Choose your path</div><p className="step-desc">Business Analyst or Systems Tester — based on what fits you, not what sounds impressive.</p></div></div>
            <div className="col-sm-6 col-lg-3"><div className="method-step h-100"><div className="step-num" aria-hidden="true">3</div><div className="step-title">Build real evidence</div><p className="step-desc">Practical activities, real tools, portfolio outputs you can show a recruiter.</p></div></div>
            <div className="col-sm-6 col-lg-3"><div className="method-step h-100"><div className="step-num" aria-hidden="true">4</div><div className="step-title">Apply with confidence</div><p className="step-desc">Interview prep, resume wins, and a structured story to tell when it counts.</p></div></div>
          </div>
        </div></section>
        <section className="section section-alt" aria-labelledby="founder-heading"><div className="container-narrow">
          <p className="section-label">The founder</p><h2 className="section-title" id="founder-heading">Built by someone who lived it.</h2>
          <div className="founder-block"><div className="d-flex flex-column flex-sm-row gap-4 align-items-start">
            <img src="/assets/img/founder-max.jpg" alt="Max Yefremov, Solution Architect and founder of GAP2IT" className="founder-photo-soft" width={120} height={120} loading="lazy" />
            <div><div className="founder-name">Max Yefremov</div><div className="founder-role">Solution Architect · Founder · 26 years in IT</div>
              <p className="founder-story">I grew up in the USSR and migrated to Australia. I faced every barrier — accent, name bias, no local experience — and made it anyway. Over 26 years I've helped more than 20 people into IT careers, often before I had a program to point them to. I built GAP2IT so the next person doesn't have to figure it out alone.</p>
              <p className="brand-line">Despite. Not because.</p>
            </div>
          </div></div>
        </div></section>
        <section className="section" aria-labelledby="testimonials-heading"><div className="container-narrow">
          <p className="section-label">Real outcomes</p><h2 className="section-title" id="testimonials-heading">People like you have done this.</h2>
          <div className="row g-3 mb-3">
            <div className="col-md-6"><div className="test-card h-100"><p className="test-outcome">Got the call before he made it back to the car. They offered on the spot — including a company car as part of the package. Max had told him beforehand: "You are 110% ready."</p><div className="test-name">Srikarth</div></div></div>
            <div className="col-md-6"><div className="test-card h-100"><p className="test-outcome">After just a few sessions — a job like that. Almost double the money. She emailed Max to ask for his invoice. His fee was three genuine smiles. She says she overpaid — smiled at least five times.</p><div className="test-name">Maria</div></div></div>
            <div className="col-md-4"><div className="test-card h-100"><p className="test-outcome">$175,000 package. "I don't know whether to laugh or cry." Still messages Max on the big days.</p><div className="test-name">A.</div></div></div>
            <div className="col-md-4"><div className="test-card h-100"><p className="test-outcome">Got the Automation Test Lead role while Max was still building the framework she needed to get it. She got there mid-build.</p><div className="test-name">S.</div></div></div>
            <div className="col-md-4"><div className="test-card h-100"><p className="test-outcome">Zero education. Zero IT experience. Six months in the program. Seven years later — double her husband's salary, working in the same government department as Max.</p><div className="test-name">M.</div></div></div>
          </div>
          <p className="test-note text-center">Real outcomes. Full names used with permission. A., S. and M. have agreed to share their stories — full names coming soon.</p>
        </div></section>
        <section className="section section-alt" aria-labelledby="doors-heading" id="choose"><div className="container-narrow">
          <p className="section-label">Choose your start</p><h2 className="section-title" id="doors-heading">Two doors. One destination.</h2>
          <div className="row g-3">
            <div className="col-md-6"><div className="door-card h-100"><div className="door-num">Door 1</div><div className="door-title">Technology feels unfamiliar</div><p className="door-body">Start with a calm 10-minute orientation. We'll explain what Business Analysts, Systems Testers, and other IT roles actually do — in plain English, with simple visuals. No prior knowledge needed. Then you'll join the Starter Pack.</p><a href="/door-new-to-tech.html" className="btn-brand">Start here — I'm new to this</a></div></div>
            <div className="col-md-6"><div className="door-card h-100"><div className="door-num">Door 2</div><div className="door-title">I'm comfortable with technology</div><p className="door-body">Skip the orientation and move straight into practical activities, portfolio building, and interview readiness. You already speak the language — let's get you hired.</p><a href="/door-tech-comfortable.html" className="btn-ghost">Start here — I know my way around</a></div></div>
          </div>
          <p className="text-center mt-3 small muted">Not sure which door? Start with Door 1. You can always move faster once you're inside.</p>
        </div></section>
        <div className="footer-cta"><div className="container-narrow"><p>Not sure yet? That's completely fine. The Starter Pack is free, takes 20–40 minutes, and requires nothing from you except curiosity.</p><a href="/free.html" className="btn-brand">Start Free</a></div></div>
      </main>
      <footer className="footer" role="contentinfo"><div className="container-wide"><div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
        <div className="footer-copy">© 2026 GAP2IT. All rights reserved.</div>
        <div className="d-flex gap-3"><a href="/faq.html">FAQ</a><a href="/contact.html">Contact</a><a href="/about.html">About</a></div>
        <div className="footer-tagline">We teach the human skills AI can't replace.</div>
      </div></div></footer>
    </>
  );
}
