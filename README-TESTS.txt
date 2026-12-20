Install once in the existing Vite React project:
  npm install -D @playwright/test @axe-core/playwright cypress
  npx playwright install chromium

Run locally:
  npx playwright test tests/home.spec.ts
  npx playwright test tests/accessibility.spec.ts

For Cypress, start the production preview in a separate terminal:
  npm run build
  npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
Then:
  npx cypress run --e2e

CI: add npm ci, npx playwright install --with-deps chromium, and npx playwright test to the Playwright and Axe jobs. For Cypress, start the preview server and run npx cypress run --e2e. Do not call the jobs passing until these commands run.

Note: Axe failures indicate issues to investigate; automated tests are not full accessibility audits.
