import PageMeta from "../components/PageMeta"
export default function About() {
  return (
   <>
<PageMeta
  title="About GAP2IT — Practical IT careers, built from lived experience"
  description="Learn about GAP2IT and its founder Max Yefremov, and how practical experience, portfolio evidence and career guidance help migrants and career changers pursue IT roles in Australia."
/>
  <section className="hero" aria-labelledby="about-heading">
    <div className="container-narrow">
      <nav aria-label="Breadcrumb" className="breadcrumb-soft">
        <a href="/">Home</a>
        <span className="sep" aria-hidden="true">›</span>
        <span className="current">About</span>
      </nav>

      <div className="eyebrow-pill">
        <span className="dot" aria-hidden="true"></span>
        Despite. Not because.
      </div>

      <h1 id="about-heading">
        Built by someone<br />
        <span className="accent">who lived the journey.</span>
      </h1>

     <p className="lead mt-3 mb-0 content-intro">
        GAP2IT exists because one person decided that figuring it out alone
        was a waste of human potential — and that the path he'd walked
        should be lit for the next person.
      </p>
    </div>
  </section>


  <section className="section section-alt" aria-labelledby="founder-heading">
    <div className="container-narrow">
      <p className="section-label">The founder</p>
      <h2 className="section-title" id="founder-heading">Max Yefremov</h2>

      <div className="founder-block mb-4">
        <div className="d-flex flex-column flex-sm-row gap-4 align-items-start">
          <img
            src="/assets/img/founder-max.jpg"
            alt="Max Yefremov, Solution Architect and founder of GAP2IT"
            className="founder-photo"
            width={120}
            height={120}
            loading="lazy"
          />
          <div>
            <div className="founder-name">Max Yefremov</div>
            <div className="founder-role">
              Solution Architect · Founder of GAP2IT and AQE ·
              26 years in IT · Canberra, Australia
            </div>
            <p className="founder-story mt-2">
              I grew up in the USSR. When it collapsed I started boxing —
              not as a sport, as survival. You learned to fight or you
              didn't eat. When I migrated to Australia,
              I had to fight a different way. Accent. Name bias.
              No local experience. Every door had a reason not to open.
              I made it anyway.
            </p>
            <p className="founder-story">
              Then I helped over 20 others make it. Not because I had a program —
              I didn't. I had a whiteboard, a clear head, and 26 years of
              knowing what hiring managers actually want. I paid for
              certifications out of my own pocket. I sat with people until
              their story reshaped. What eventually emerged was not a set of favours, but a repeatable way of turning confusion into readiness — the system GAP2IT is built on.
            </p>
            <p className="brand-line">Despite. Not because.</p>
          </div>
        </div>
      </div>

      <div className="card-surface p-4 mb-4 content-card-accent">
       <div className="content-card-accent-label">
          The moment that named this
        </div>
       <p className="about-story-text">
          A CIO of a recruitment agency — she runs programs for migrant women
          — once asked Max to present to 250 women in Melbourne. He offered
          to send his student instead. Better accent. More polished.
        </p>
       <p className="about-story-text">
          She shook her head.
        </p>
        <p className="content-card-accent-quote">
          "My girls are first and second wave immigrants. They or their
          parents speak with heavy accents like you do. They want to see
          YOU — with your scars and troubles. A person who made it
          DESPITE. Not because."
        </p>
      <p className="content-card-accent-note">
          That's the brand. Not a tagline. An identity.
        </p>
      </div>
    </div>
  </section>

  <section className="section" aria-labelledby="story-heading">
    <div className="container-narrow">
      <p className="section-label">The longer story</p>
      <h2 className="section-title" id="story-heading">
        26 years. A few good stories.
      </h2>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
            <div className="content-card-heading">
              He built the resume tool before AI existed
            </div>
            <p className="sp-hint mb-0">
              Tabbed interface, role selection — BA, QA, BI, Developer —
              skill tickboxes, STAR-based summary templates, education
              and achievements sections. A CIO wanted to show it to
              250 women in Melbourne. That's the tool GAP2IT grew from.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
          <div className="content-card-heading">
              He was checking accessibility before it was mandatory
            </div>
            <p className="sp-hint mb-0">
              In 2008, when WCAG was about to become mandatory for
              government sites, Max audited countless government body websites
              uninvited and sent 3-page reports to all of them.
              He got angry replies. No regulatory body meant no fines
              meant no business. He was 15 years too early. 😄
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
           <div className="content-card-heading">
              He sat with Anya until her story changed
            </div>
            <p className="sp-hint mb-0">
              "What did you do?" "Nothing." He kept asking. Pizza
              delivery became logistics management. Instagram for a
              company became social media management. The work was
              the same. The framing changed everything. She got the role.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
            <div className="content-card-heading">
              He forced Rajani to go to the interview
            </div>
            <p className="sp-hint mb-0">
              She refused — "I'm not ready." He told her: "Worst case
              you're exactly where you are but smarter. Go." She went.
              She got the job. Seven years later she makes double her
              husband's salary and often works with Max contracting for major clients.
            </p>
          </div>
        </div>
      </div>

     <div className="card-surface p-4 content-card-highlight">
        <p className="content-card-highlight-title">
          He tells students: "You miss 100% of the shots you don't take."
        </p>
       <p className="content-card-highlight-text">
          He applies the same rule to GAP2IT. The program was ready
          when it was just him and a whiteboard. One real cohort validates it.
          The only thing that was ever missing was deciding it was
          good enough to ship.
        </p>
      </div>
    </div>
  </section>

  <section className="section section-alt" aria-labelledby="beliefs-heading">
    <div className="container-narrow">
      <p className="section-label">What we believe</p>
      <h2 className="section-title" id="beliefs-heading">
        Four principles. Always in this order.
      </h2>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
            <div className="about-principle-number">01</div>
            <div className="content-card-subheading">  Clarity first
            </div>
            <p className="sp-hint mb-0">
              Define the role, then learn with purpose. Generic
              "get into IT" advice leads nowhere. We start with
              the specific job and work backwards from there.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
            <div className="about-principle-number">02</div>
            <div className="content-card-subheading">  Practice over theory
            </div>
            <p className="sp-hint mb-0">
              Tools, tickets, test cases, artefacts. Real outputs
              that go into a real portfolio. Employers don't hire
              people who know about doing the work. They hire people
              who can show they've done it.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
           <div className="about-principle-number">03</div>
            <div className="content-card-subheading">  Story matters
            </div>
            <p className="sp-hint mb-0">
              Your background is not a liability. Accounting,
              hospitality, the military, retail — every background
              has transferable skills. We help you find them,
              name them correctly, and present them with evidence.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-surface p-4 h-100">
           <div className="about-principle-number">04</div>
            <div className="content-card-subheading">
              Coach, don't carry
            </div>
            <p className="sp-hint mb-0">
              We set the frame. You do the reps. The confidence
              that comes from doing real work is the only confidence
              that holds up under interview pressure. We can't give
              it to you — but we can build the conditions for you
              to build it yourself.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section className="section" aria-labelledby="outcomes-heading">
    <div className="container-narrow">
      <p className="section-label">Real outcomes</p>
      <h2 className="section-title" id="outcomes-heading">
        People like you have done this.
      </h2>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <div className="test-card h-100">
            <p className="test-outcome">
              <strong>Before:</strong> Mid‑career professional unsure whether he was actually interview‑ready.<br />
              <strong>After:</strong> Offered the role immediately after interview.<br />
              <strong>Evidence:</strong> Clear articulation of experience and confident walkthrough of real work.
            </p>
            <div className="test-name">Srikanth</div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="test-card h-100">
            <p className="test-outcome">
              <strong>Before:</strong> Strong skills, fragmented story.<br />
              <strong>After:</strong> Secured a role after targeted preparation.<br />
              <strong>Evidence:</strong> Résumé and interview narrative aligned to concrete work.
            </p>
            <div className="test-name">Maria</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="test-card h-100">
            <p className="test-outcome">
              <strong>Before:</strong> Senior professional repositioning in a tight market.<br />
              <strong>After:</strong> Accepted a $175,000 package.<br />
              <strong>Evidence:</strong> Senior‑level interview confidence and clear value framing.
            </p>
            <div className="test-name">A. — Senior professional</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="test-card h-100">
            <p className="test-outcome">
              <strong>Before:</strong> Mid‑career tester without a leadership narrative.<br />
              <strong>After:</strong> Moved into an Automation Test Lead role.<br />
              <strong>Evidence:</strong> Demonstrated testing strategy and delivery judgement.
            </p>
            <div className="test-name">S. — QA professional</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="test-card h-100">
            <p className="test-outcome">
              <strong>Before:</strong> No formal education or IT background.<br />
              <strong>After:</strong> Secured an IT role within six months.<br />
              <strong>Evidence:</strong> Portfolio artefacts and confident explanation of real work.
            </p>
            <div className="test-name">R. — Career changer</div>
          </div>
        </div>
      </div>

      <p className="test-note text-center">
       Stories grow as people grow comfortable sharing them.
      Some names appear immediately. Others come later — by choice.
      </p>
    </div>
  </section>


  <section className="section section-alt" aria-labelledby="aqe-heading">
    <div className="container-narrow">
      <p className="section-label">The wider work</p>
      <h2 className="section-title" id="aqe-heading">
        GAP2IT is part of something larger.
      </h2>
      <div className="row g-3 align-items-center">
        <div className="col-md-8">
          <p className="about-story-text">
            GAP2IT sits alongside AQE — MaxyAccessibility — an accessibility
            consulting practice that audits, advises, and builds automated
            testing frameworks for organisations that need to meet WCAG
            and Australian government accessibility requirements.
          </p>
          <p className="about-story-text about-story-text-last">
            Both operate under Maximum Data Solutions (MDS). Both are
            built on the same principle: clarity first, practice over theory,
            story matters, coach don't carry.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <a href="https://maxyaccessibility.com.au" target="_blank"
             rel="noopener noreferrer" className="btn-ghost">
            Visit AQE →
          </a>
        </div>
      </div>
    </div>
  </section>


  <div className="footer-cta">
    <div className="container-narrow text-center">
      <p>

  Ready to start? Start free — no login, no commitment, 20–40 minutes.
  If it clicks, apply. We’ll tell you honestly if you’re ready.

      </p>
      <div className="d-flex flex-wrap gap-3 justify-content-center">
        <a href="/apply.html" className="btn-brand">
  Apply to the program
</a>
        <a href="/#choose" className="btn-ghost">Try free first</a>
      </div>
    </div>
  </div>

  </>
  );
}