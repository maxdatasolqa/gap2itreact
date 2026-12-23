import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about.html' },
  { name: 'Program', path: '/program.html' },
  { name: 'Contact', path: '/contact.html' },
  { name: 'FAQ', path: '/faq.html' },
  { name: 'JobHunt', path: '/jobhunt.html' },
  { name: 'Free', path: '/free.html' },

];

for (const pageInfo of pages) {
  test(`${pageInfo.name} has no detectable accessibility violations`, async ({ page }) => {
    await page.goto(pageInfo.path);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const violations = results.violations.map(v => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.map(n => n.target),
    }));

    expect(violations).toEqual([]);

  });
}