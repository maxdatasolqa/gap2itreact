import type { Resource } from '../types/Resource';

export const resources: Resource[] = [
  {
    id: 'ba-qa-reference',
    title: 'BA & QA Quick Reference',
    description:
      'One page. Plain English summary of what Business Analysts and Systems Testers actually do — useful on day one of a job search or day one of a new role.',
    href: '/assets/docs/ba-qa-quickref.docx',
    format: 'Word',
  },
  {
    id: 'resume-wins',
    title: '10 Résumé Wins',
    description:
      'Ten specific things you can fix on your resume this week. Most people have at least four of these issues without realising. Applies to any role, not just IT.',
    href: '/assets/docs/resume-wins.docx',
    format: 'Word',
  },
  {
    id: 'accessibility-check',
    title: 'Accessibility Quick Check',
    description:
      'A practical starter checklist for testing web accessibility. Australian government projects must meet WCAG 2 AA — this gives you the basics to start checking any page.',
    href: '/assets/docs/a11y-smokecheck.docx',
    format: 'Word',
  },
  {
    id: 'ba-qa-quiz',
    title: 'BA or QA? Self-Check Quiz',
    description:
      'Still not sure which path fits you better? This short quiz helps you think it through — no scoring system, just the right questions to ask yourself.',
    href: '/assets/docs/ba-qa-quiz.docx',
    format: 'Word',
  },
  {
    id: 'ado-reference',
    title: 'Azure DevOps Quick Reference',
    description:
      'Azure DevOps (ADO) is the most common project management tool in Australian IT teams. This cheat sheet covers the key concepts you will encounter in your first role.',
    href: '/assets/docs/ado-quickref.docx',
    format: 'Word',
  },
  {
    id: 'all-resources',
    title: 'Download Everything',
    description:
      ' All five documents in a single zip file. Easier if you want everything at once.',
    href: '/assets/docs/gap2it-lead-magnets.zip',
    format: 'ZIP',
  },
];