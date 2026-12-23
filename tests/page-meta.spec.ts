import { test, expect } from '@playwright/test';
const pages = [
  {
    path: '/',
    title: 'GAP2IT — Start where you are. Build real confidence.',
  },
  {
    path: '/about.html',
    title: 'About GAP2IT — Practical IT careers, built from lived experience',
  },
  {
    path: '/program.html',
    title: 'GAP2IT Program — From “I want IT” to job-ready BA or QA in 6–8 weeks',
  },
  {
    path: '/contact.html',
    title: 'Contact GAP2IT — Ask us anything',
  },
  {
    path: '/faq.html',
    title: 'GAP2IT FAQ — IT careers, program fit, AI, and entry into IT',
  },
];

for (const pageInfo of pages) {
  test(`${pageInfo.path} has the correct title`, async ({ page }) => {
    await page.goto(pageInfo.path);
    await expect(page).toHaveTitle(pageInfo.title);
  });
}