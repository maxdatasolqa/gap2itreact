# GAP2IT — Static Marketing Site (v1)

A clean, minimal static website for GAP2IT. Built with HTML/CSS and Bootstrap 5. Copy reflects the GAP2IT snapshot you provided. Palette: blueish–greyish.

## Structure
```
/ (root)
  index.html
  about.html
  program.html
  faq.html
  apply.html
  contact.html
  login.html (redirect shim to your LMS)
  /assets
    /css/styles.css
    /js/main.js
```

## Quick Customisations
- **Application link:** edit `apply.html` and update the `href` of the `#applyLink` button to your Google Form.
- **Student login URL:** edit `login.html` (meta refresh + anchor) to your actual LMS login.
- **Email:** edit `contact.html` to your real inbox.
- **Brand colours & spacing:** tweak CSS variables at the top of `assets/css/styles.css`.

## Hosting (SmarterASP or any static host)
1. Create a site/app or map your new domain to a folder (e.g., `/wwwroot/gap2it-site`).
2. Upload all files preserving the folder structure.
3. Set **default documents** to include `index.html`.
4. Ensure HTTPS is enabled on the domain.
5. (Optional) If you later move LMS to a subdomain, keep `login.html` as a redirect shim.

## Notes
- This site is **marketing-only**. No backend required. Easy to migrate to Netlify/Vercel later.
- Bootstrap loaded via CDN; fonts via Google Fonts.
- Accessibility: good contrast, semantic landmarks, large tap targets; refine as you add content.

---
MIT-style: do what you like.
