import PageMeta from "../components/PageMeta"
export default function Faq() {
  return (
   <>
    <PageMeta
    title="GAP2IT FAQ — IT careers, program fit, AI, and entry into IT"
    description="Answers to common questions about moving into IT roles with GAP2IT — who it’s for, time commitment, AI concerns, tools used, costs, and how it differs from courses or bootcamps."
    />
    <section className="hero" aria-labelledby="faq-heading">
    <div className="container-narrow">
      <nav aria-label="Breadcrumb" className="breadcrumb-soft">
        <a href="/">Home</a>
        <span className="sep" aria-hidden="true">›</span>
        <span className="current">FAQ</span>
      </nav>

      <div className="eyebrow-pill">
        <span className="dot" aria-hidden="true"></span>
        Honest answers
      </div>

      <h1 id="faq-heading">Frequently asked questions.</h1>

      <p className="lead mt-3 mb-0 contact-intro">
        If something isn't covered here, send us a message —
        we reply to every one.
        <a href="/contact.html" className="faq-contact-link">Contact us →</a>
      </p>
    </div>
  </section>

  <section className="section section-alt" aria-labelledby="faq-overview-heading">
    <div className="container-narrow">
<p className="section-label">Quick clarity</p>
<h2 className="section-title  faq-section-heading" id="faq-overview-heading">
  What GAP2IT is (and isn’t)
</h2>

<div className="mb-5">

  <details className="mb-2">
    <summary>What is GAP2IT?</summary>
    <p>
      GAP2IT is a structured pathway designed to help people move into IT roles
      in Australia — especially Business Analysis and Quality Assurance.
      It focuses on clarity, fundamentals, real practice, and building
      evidence you can actually use in interviews.
    </p>
  </details>

  <details className="mb-2">
    <summary>Is this a course?</summary>
    <p>
      Not really. It’s closer to a structured pathway that combines learning,
      practice, and real application — rather than a one-off course.
    </p>
  </details>

  <details className="mb-2">
    <summary>Is this AI-based learning?</summary>
    <p>
      No. AI is used only where useful as a support tool — the structure,
      thinking, and guidance are human-first.
    </p>
  </details>

  <details className="mb-2">
    <summary>Is it a subscription model?</summary>
    <p>
      No. The Starter Pack is free, and the program itself runs in structured
      cohorts rather than ongoing subscriptions.
    </p>
  </details>

  <details className="mb-2">
    <summary>Is this about building experience?</summary>
    <p>
      Partly. The program includes micro-labs and realistic practice tasks
      that help build confidence and portfolio evidence — not artificial
      “fake projects”.
    </p>
  </details>

  <details className="mb-2">
    <summary>Is this interview preparation?</summary>
    <p>
      Interview preparation is part of it, but not the focus. Most of the work
      happens earlier — building clarity, structure, and practical thinking
      so interviews become easier.
    </p>
  </details>

</div>

      <p className="section-label">About the program</p>
      <h2 className="section-title faq-section-heading" id="faq-about-heading" >
        The basics
      </h2>

      <div className="mb-5">

        <details className="mb-2">
          <summary>Who is this program for?</summary>
          <p>
            Migrants and new Australians building local evidence from scratch,
            career changers coming from any background — accounting, hospitality,
            teaching, retail, the military — recent graduates with theory but
            no workplace portfolio, and anyone anxious about AI replacing their
            job before they get started. It has also worked for people in the
            US, Jamaica, and Mexico. The skills are universal.
          </p>
        </details>

        <details className="mb-2">
          <summary>How much does the program cost?</summary>
          <div>
           <p>The core program is <strong>$2,500</strong>. Payment plans are available — typically fortnightly across the program duration,
            so the commitment stays manageable while you're building toward your first role.</p>

          <p>For context:</p>

          <div className="comparison-row">
            <span>Most bootcamps — $5,000 to $15,000, over 6–12 months</span>
            <span>A single career coach — $200 to $400 per hour</span>
            <span>A TAFE certificate — $3,000 to $8,000, 12 to 18 months</span>
            <span className="highlight">GAP2IT — $2,500, 6–8 weeks, portfolio-first, built around getting hired</span>
          </div>

          <p>A small number of <strong>reduced-fee places</strong> are available each cohort for people who are genuinely the right fit but can't meet the full fee. If that's you, say so in your application — there's no awkward conversation required.</p>

          <p>*There's a <strong>full refund within the first week</strong> if it's not the right fit. No questions, no pressure. And if life happens after that point, we'll have that conversation one on one.</p>

          </div>
        </details>



        <details className="mb-2">
          <summary>Do I need prior IT experience?</summary>
          <p>
            No. Curiosity, consistency, and basic computer literacy are enough
            to start. The program builds from the ground up. The free Starter
            Pack is designed specifically to show you what BA and QA work
            actually feels like before you commit to anything.
          </p>
        </details>

        <details className="mb-2">
          <summary>How is this different from a course or a bootcamp?</summary>
          <p>
            A course teaches you what to think. We give you situations to
            work through. A course gives you a certificate. We give you a
            folder of real evidence. A bootcamp ends when the content ends.
            We stay with you through the interview. The outputs you produce
            during the program go directly into your portfolio — they're not
            exercises that disappear.
          </p>
        </details>

        <details className="mb-2">
          <summary>How long does the program take?</summary>
          <p>
            The core program includes an onboarding week (Week 0), followed by six weeks of structured learning (Weeks 1–6).
            The premium option
            adds a two-week simulation sprint (Weeks 7–8). Both are designed around 2–3 hours of async work per
            week plus two 90-minute live sessions.
          </p>
        </details>

        <details className="mb-2">
          <summary>How much time do I need each week?</summary>
          <p>
            Two live sessions of 90 minutes each, plus office hours, plus
            2–3 hours of async work. Live sessions are valuable but not
            mandatory — everything works asynchronously with replays
            posted within 72 hours. A short mini-task is required to count
            the replay as attendance.
          </p>
        </details>

        <details className="mb-2">
          <summary>What tools will I use?</summary>
          <p>
            Azure DevOps (the most common project management tool in
            Australian IT teams), SQL basics, SDLC and Agile fundamentals,
            and accessibility testing tools. You don't need to buy or
            install anything before starting — access is provided.
          </p>
        </details>


      </div>


      <p className="section-label">The free Starter Pack</p>
      <h2 className="section-title faq-section-heading" id="faq-free-heading" >
        Before you commit
      </h2>

      <div className="mb-5">

        <details className="mb-2">
          <summary>What's in the free Starter Pack?</summary>
          <p>
            Business Analysis and Systems Testing explained in plain English,
            a short hands-on activity where you write real acceptance criteria
            and log real defects, resume and interview foundations, a clear
            map of what comes next, and five free downloadable resources —
            all with no login and no email required.
          </p>
        </details>

        <details className="mb-2">
          <summary>Do I need to do the Starter Pack before applying?</summary>
          <p>
            No — but it's worth doing. It takes 20–40 minutes and gives you
            a clear sense of whether BA or QA work appeals to you, which
            makes the application conversation more productive for both sides.
          </p>
        </details>

        <details className="mb-2">
          <summary>The Starter Pack says I can try the buggy pages — what are those?</summary>
          <p>
            Two deliberately broken web pages — a login page and a registration
            page — designed for QA practice. They contain real-world defects:
            typos, broken links, missing form labels, unmasked passwords,
            no validation, and more. Your job is to find them and log them
            as you would on a real project. A full reveal is available after
            you've tried.
          </p>
        </details>

      </div>


      <p className="section-label">Results and integrity</p>
      <h2 className="section-title faq-section-heading" id="faq-results-heading">
        What you can expect
      </h2>

      <div className="mb-5">

        <details className="mb-2">
          <summary>Will I get a reference letter?</summary>
          <p>
            Not guaranteed, and not purchasable. Reference letters are
            offered when earned — through consistent attendance, quality
            deliverables, mock-interview readiness, and sprint performance.
            When provided, they describe observed contributions only.
            This protects both you and the integrity of the program.
          </p>
        </details>

        <details className="mb-2">
          <summary>Can I get real project exposure?</summary>
          <p>
            Where possible, selected participants gain micro-exposure to
            real projects — accessibility checks for community organisations,
            charity QA tasks, data validation work — to observe the SDLC
            and Azure DevOps in a real context. This is not guaranteed
            for every cohort but is offered when opportunities arise.
          </p>
        </details>

        <details className="mb-2">
          <summary>What does "job-ready" actually mean?</summary>
          <p>
            It means you can walk into an interview with a portfolio of
            real outputs, a clear answer to "tell me about yourself," and
            the ability to talk through your work with specifics. It doesn't
            mean we guarantee a job — that depends on the market, your
            effort, and timing. What we guarantee is that you'll leave
            better equipped than you arrived.
          </p>
        </details>

      </div>


      <p className="section-label">Common concerns</p>
      <h2 className="section-title  faq-section-heading" id="faq-concerns-heading">
        Things people worry about
      </h2>

      <div className="mb-5">

        <details className="mb-2">
          <summary>Will AI replace BA and QA roles before I even start?</summary>
          <p>
            AI is changing IT — that's real. But Business Analysts and
            Systems Testers are judgment roles. A BA needs to understand
            what a business actually needs, not what it thinks it needs —
            and have that conversation with a room full of stakeholders.
            A QA needs to think adversarially: what could go wrong in ways
            nobody planned for? AI generates tests. Humans decide what matters.
            The roles AI is replacing are repetitive and rule-based.
            BA and QA are not. That's why 240+ roles are still being posted
            on Seek in Australia every month.
          </p>
        </details>

        <details className="mb-2">
          <summary>I don't have local Australian experience — is this still for me?</summary>
          <p>
            This program was built specifically for that situation.
            The founder migrated USSR → Israel → Australia and faced
            the same barrier. The whole point is to build
            Australian-style evidence from scratch — real outputs,
            real tools, a portfolio that speaks the local language —
            so "no local experience" stops being a reason not to call you.
          </p>
        </details>

        <details className="mb-2">
          <summary>I'm not in Australia — can I still join?</summary>
          <p>
            Yes. The program has worked for people in the US, Jamaica,
            and Mexico. The BA and QA skills are universal — the tools,
            the methodologies, the portfolio approach all transfer across
            markets. If you're targeting a specific country, mention it
            in your application and we'll discuss how to tailor the
            job-search and interview preparation accordingly.
          </p>
        </details>

        <details className="mb-2">
          <summary>Am I too old to switch careers into IT?</summary>
          <p>
            Every person we've placed came from somewhere different —
            and at different stages of life. Age is not the barrier.
            The barrier is proof: do you have evidence that you can
            do the work? That's what the program builds.
            Employers who won't consider you because of your age
            are not the employers you want to work for anyway.
          </p>
        </details>

        <details className="mb-2">
          <summary>I'm worried I'm not technical enough.</summary>
          <p>
            BA and QA are not developer roles. You are not expected to
            write code. You are expected to think clearly, communicate
            precisely, and work systematically — skills most people
            already have from previous careers without realising it.
            The free Starter Pack is specifically designed to show you
            this before you commit to anything.
          </p>
        </details>

        <details className="mb-2">
          <summary>How do I apply?</summary>
          <p>
            Fill out the short <a href="/apply.html">application form</a>.
            It takes about 5 minutes. We review within 24–48 hours and
            send a friendly onboarding email if it's a good fit.
            No essay questions — we're looking for genuine interest,
            realistic availability, and a willingness to do the work.
          </p>
        </details>

      </div>


    <div className="card-surface p-4 text-center content-card-highlight">
        <div className="content-card-heading">
          Still have a question?
        </div>
       <p className="faq-response-note">
          Send us a message. We reply to every one — usually within
          24 hours, always without a sales pitch.
        </p>
        <a href="/contact.html" className="btn-brand">Get in touch</a>
      </div>

    </div>
  </section>
    </>
  );
}