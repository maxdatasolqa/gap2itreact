import PageMeta from "../components/PageMeta"
export default function JobHunt() {
  return (
    <>
     <PageMeta
            title="Free job-hunting resources | Maxim Yefremov."
            description="Free job-hunting resources: six things to know when looking for work in IT, ten resume fixes, interview basics and reference sheets. No signup, no email address."
          />
          <section className="hero" aria-labelledby="hunt-heading">
    <div className="container-narrow">
      <h1 id="hunt-heading">Free job-hunting resources</h1>
     <p className="lead mt-3 mb-0 hunt-intro">
        Six things I&rsquo;d tell someone looking for work in IT, ten resume
        fixes and some interview basics. No signup, no email address. Take what
        helps and ignore the rest.
      </p>
      <div className="card-surface p-4 mt-4 quickstart">
        <div className="quickstart-heading">Where to start</div>
        <ul className="quick-list">
          <li><strong>Not getting interviews?</strong> Start with the <a href="#resume">resume checklist</a>.</li>
          <li><strong>Getting interviews but no offers?</strong> Start with <a href="#interviews">interview preparation</a>.</li>
          <li><strong>No commercial experience?</strong> Start with <a href="#build">building practical evidence</a>.</li>
          <li><strong>Not finding suitable vacancies?</strong> Look at <a href="#alerts">job alerts</a> and <a href="#graduate">graduate programs</a>.</li>
        </ul>
      </div>
      <p className="jump">
        <a href="#six">Six things</a>
        <a href="#resume">Resume fixes</a>
        <a href="#interviews">Interview basics</a>
        <a href="#downloads">Downloads</a>
      </p>
    </div>
  </section>

  <section className="section hunt" aria-label="Resources">
    <div className="container-narrow">


      <h2 className="section-title" id="six">Six things I&rsquo;d tell someone looking for work in IT</h2>

      <p>
        I&rsquo;ve spent years interviewing candidates, reviewing applications and
        helping people into IT, and I&rsquo;ve applied for jobs myself. Whether
        you&rsquo;re a recent graduate or changing careers, the advice is much the
        same. Good people
        miss out for reasons that have little to do with ability. There&rsquo;s no
        magic formula here, just what I&rsquo;ve seen work.
      </p>

      <h3 id="portfolio">1. Treat your career as a portfolio</h3>
      <p>
        Your education, experience, projects, resume and interview skills are one
        portfolio. Keep working on it before you need it, not when you&rsquo;re out of
        work and find your resume is out of date and your technical knowledge is
        five years old.
      </p>
      <p>
        A few short courses a year help. LinkedIn Learning, Microsoft Learn, AWS
        Skill Builder and free university courses are good places to start. But
        don&rsquo;t collect certificates for the sake of it. Learn something, try it,
        build something, and be able to explain what you learned.
      </p>

      <h3 id="build">2. Keep building things while you look</h3>
      <p>
        You don&rsquo;t need an employer&rsquo;s permission to practise your profession.
        Build a website for a local church. Help a charity organise its data.
        Make a booking app for a dance studio. Write a parser, automate something
        annoying or contribute to an open-source project. It doesn&rsquo;t need to be
        revolutionary. It needs to solve a real problem.
      </p>
      <p>
        If you can, work with other people. A GitHub repository is useful, but
        having someone review your code, challenge your design or test your app
        teaches you something different.
      </p>
      <p>
        Platforms like Upwork and Fiverr can also work. Even a small paid job
        gives you a real customer, deadlines and requirements that change halfway
        through. Don&rsquo;t undervalue yourself, though. The aim is experience, not
        becoming the cheapest developer on the internet.
      </p>

      <h3 id="stories">3. Turn your projects into 90-second stories</h3>
      <p>
        Take three or four projects, successful or not. Both count. For each,
        prepare a short story:
      </p>
      <ul className="check-list">
        <li><strong>The problem:</strong> what were you trying to solve?</li>
        <li><strong>Your contribution:</strong> what did you personally do?</li>
        <li><strong>The difficulty:</strong> what went wrong or surprised you?</li>
        <li><strong>The result:</strong> what happened, and what did you learn?</li>
      </ul>
      <p>Aim for about 90 seconds. For example:</p>
      <p className="hunt-example">
        I built a small application using .NET and SQL Server. It worked locally,
        but deployment failed because I&rsquo;d configured the database connection
        incorrectly. I investigated the logs, identified the configuration issue
        and fixed it. Then I documented the deployment process so I wouldn&rsquo;t
        repeat the mistake.
      </p>
      <p>
        That&rsquo;s a perfectly respectable junior interview answer. You don&rsquo;t
        need to pretend you built Microsoft&rsquo;s next cloud platform, and something
        that didn&rsquo;t work often tells an interviewer more about you than
        something that did.
      </p>

      <h3 id="alerts">4. Make your job search work for you</h3>
      <p>
        Job hunting can become a full-time job, and a miserable one. Instead of
        checking SEEK, LinkedIn, Indeed and APSJobs twenty times a day, set up a
        few targeted alerts. The job boards have built-in alerts, and an AI
        assistant such as ChatGPT, Gemini or Muse can help you keep track. Some
        of them can run searches on a schedule and send you the results. Start
        with three or four searches, for example:
      </p>
      <ul className="check-list">
        <li>Junior .NET Developer, Canberra</li>
        <li>Graduate Data Analyst, Australia</li>
        <li>Junior Azure Administrator, remote or hybrid</li>
        <li>Entry-level Business Analyst, ACT</li>
      </ul>
      <p>
        Search by the kind of work as well as the title, because employers name
        similar work differently. And don&rsquo;t trust an AI-generated job list.
        Check the actual advertisement, the employer and the closing date before
        you spend time on an application. Spend less time finding ads and more
        time preparing good applications.
      </p>

      <h3 id="tailor">5. Tailor every application</h3>
      <p>
        Please don&rsquo;t send the same resume and cover letter to fifty employers.
        Every employer has a different problem to solve. Read the ad and ask what
        the organisation actually needs someone to do. Then find the projects,
        skills and achievements that show you could help, and put those first.
        You don&rsquo;t need to invent experience or pretend to be an expert in
        everything. You need to make your real experience easy to find.
      </p>
      <p>
        In the cover letter, skip the opening about being passionate, motivated
        and results-driven. Tell me something you&rsquo;ve done. For example:
      </p>
      <p className="hunt-example">
        I&rsquo;ve been learning SQL Server and recently built a database for a
        university project. I also practised backing it up and restoring it after
        deliberately breaking the application.
      </p>
      <p>
        Now I know something about you. Use AI to improve your writing if you
        like, but don&rsquo;t let it replace your experience with generic language.
        If an employer specifically prohibits AI assistance, respect that.
      </p>

      <h3 id="graduate">6. Don&rsquo;t overlook graduate programs</h3>
      <p>
        Large consultancies and government agencies run structured graduate
        programs for people without much commercial experience. They&rsquo;re
        competitive, but worth a look.
      </p>
      <ul className="check-list">
        <li><strong>Australian Government:</strong> the <a href="https://www.apsjobs.gov.au/s/graduate-portal">APS Jobs graduate portal</a> lists the Australian Government Graduate Program streams, including Digital (ICT) and Data. Many agencies also run their own programs, for example <a href="https://www.dewr.gov.au/graduate-and-entry-level-programs/graduate-program/digital-including-ict-stream">DEWR&rsquo;s Digital stream</a>, <a href="https://www.servicesaustralia.gov.au/who-were-looking-for-national-graduate-program">Services Australia</a>, the <a href="https://www.ato.gov.au/about-ato/careers/entry-level-programs/the-ato-graduate-program/apply-for-the-graduate-program">ATO</a>, <a href="https://www.homeaffairs.gov.au/about-us/careers/graduate-program">Home Affairs</a> and <a href="https://www.dfat.gov.au/careers/dfat-aps-careers/graduate-program">DFAT</a>.</li>
        <li><strong>Consulting and technology:</strong> <a href="https://accenture.com/au-en/careers/diploma-careers">Accenture</a> (its Analyst Experience program also takes people with a TAFE diploma or a technology course), plus Deloitte, EY, KPMG and IBM. <a href="https://au.gradconnection.com/">SEEK Grad</a> lists current graduate roles from many employers in one place.</li>
      </ul>
      <p>
        They can offer structured learning, real project work, mentors, exposure
        to large technology environments and a recognised starting point.
      </p>
      <p>
        Check eligibility carefully. Government programs generally require
        Australian citizenship (some accept people who will be granted it before
        they start). Consulting programs vary by employer, location and role.
        If you&rsquo;re on a temporary visa, including a 485 or 491, check each
        program&rsquo;s rules rather than assuming you&rsquo;re in or out. Graduation-year
        limits vary too, from a couple of years to five or more. If you&rsquo;re
        changing careers and graduated a while ago, check those rules first and
        skip the programs you won&rsquo;t qualify for. The main government intakes
        have tended to open around March and close in April, so check dates now.
      </p>

      <h3>One last thing: don&rsquo;t confuse rejection with inability</h3>
      <p>
        You can do everything reasonably well and still miss out. Sometimes
        another applicant has more relevant experience. Sometimes the employer
        changes direction. Sometimes there are fifty applicants for two
        positions. Sometimes you don&rsquo;t interview well on the day. None of that
        means your skills have gone anywhere.
      </p>
      <p>
        Keep learning, keep building and keep improving how you explain what
        you&rsquo;ve done. An interview also works both ways: you&rsquo;re deciding
        whether you want to work with them, too.
      </p>


      <h2 className="section-title mt-5" id="resume">Your resume: ten things to fix this week</h2>
      <p>These apply to any role, not just IT.</p>
      <ol>
        <li><strong>Replace the objective with a short summary.</strong> Two sentences: your background, the role you&rsquo;re after, and your strongest relevant skill.</li>
        <li><strong>Write each role in STAR terms:</strong> situation, task, action, result. &ldquo;Managed social media&rdquo; becomes &ldquo;grew Instagram followers from 200 to 1,400 in six months by posting daily and replying to comments.&rdquo;</li>
        <li><strong>Describe your experience in the target role&rsquo;s terms.</strong> If you delivered pizzas, you handled logistics. If you worked a register, you handled high-volume transactions under time pressure.</li>
        <li><strong>Use the job ad&rsquo;s wording where it&rsquo;s accurate.</strong> Automated screening may not link &ldquo;requirements gathering&rdquo; with &ldquo;collecting information from stakeholders.&rdquo;</li>
        <li><strong>Add a skills section, even at entry level.</strong> Tools you&rsquo;ve used, methods you know, and soft skills with a bit of evidence.</li>
        <li><strong>Include projects and self-directed learning.</strong> A university assignment, something you built, a lab you completed. Say what you made and what it did.</li>
        <li><strong>Keep it to one page</strong> if you have under five years of experience. Cut the oldest or least relevant roles.</li>
        <li><strong>Drop &ldquo;references available on request.&rdquo;</strong> Everyone knows. Use the line for something real.</li>
        <li><strong>Check Australian spelling:</strong> organisation, analyse. Small things show you&rsquo;ve adapted to the local context.</li>
        <li><strong>Have someone read it aloud.</strong> Not to check spelling, but to hear whether it sounds like you. If they stumble, rewrite that sentence.</li>
      </ol>


      <h2 className="section-title mt-5" id="interviews">Interviews: the basics</h2>

      <h3>&ldquo;Tell me about yourself&rdquo;</h3>
      <p>
        It isn&rsquo;t an invitation to recite your life story. Think of it as a
        60-second pitch in three parts: where you&rsquo;ve been (your background in
        plain English), where you&rsquo;re going (why this kind of role), and why here
        (one specific thing about this team or role).
      </p>

      <h3 id="star">When they ask for an example, use STAR</h3>
      <p>
        Questions that start &ldquo;Tell me about a time when&hellip;&rdquo; all have the
        same shape. Answer in four steps:
      </p>
      <ul className="check-list">
        <li><strong>Situation:</strong> set the context briefly.</li>
        <li><strong>Task:</strong> what was your responsibility?</li>
        <li><strong>Action:</strong> what did <em>you</em> do, not the team?</li>
        <li><strong>Result:</strong> what happened, with a number if you have one, and what you learned.</li>
      </ul>
      <p>
        Prepare five or six stories, because the same story can answer many
        different questions. Your 90-second project stories from
        <a href="#stories">point 3</a> work here too.
      </p>

      <h3>Be honest about what you haven&rsquo;t done yet</h3>
      <p>
        Trying to sound more experienced than you are usually backfires, because
        experienced interviewers ask follow-up questions. This works better:
        &ldquo;I haven&rsquo;t done that professionally yet, but here&rsquo;s how I approached it
        in a project, and here&rsquo;s what I learned.&rdquo; Honesty backed by evidence of
        effort is more convincing than a polished answer that falls apart on the
        second question.
      </p>


      <h2 className="section-title mt-5" id="downloads">Reference sheets to download</h2>
      <ul className="doc-list">
        <li>
          <a href="/assets/docs/resume-wins.docx">10 R&eacute;sum&eacute; Wins (Word)</a>
          <span>The list above as a document you can keep.</span>
        </li>
        <li>
          <a href="/assets/docs/ado-quickref.docx">Azure DevOps quick reference (Word)</a>
          <span>Key concepts you&rsquo;ll meet in most Australian IT teams.</span>
        </li>
        <li>
          <a href="/assets/docs/a11y-smokecheck.docx">Accessibility quick check (Word)</a>
          <span>A starter checklist for testing web accessibility.</span>
        </li>
        <li>
          <a href="/assets/docs/ba-qa-quickref.docx">BA and QA quick reference (Word)</a>
          <span>A one-page plain-English summary of what business analysts and testers do.</span>
        </li>
      </ul>

      <p className="job-note mt-5 mb-0">
        Made by Maxim Yefremov in Canberra. Free to use and share.<br />
        Updated December 2026
      </p>
    </div>
  </section>

    </>);
}