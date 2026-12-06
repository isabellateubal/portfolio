// Builds public/isabella-teubal-cv.pdf from the CV content in src/site.mjs.
// Run:  node make-cv-pdf.mjs   (then node build.mjs)
import { createRequire } from 'node:module';
import { site, cv } from './src/site.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const domain = site.url.replace(/^https?:\/\//, '');

const html = `<!doctype html><html><head><meta charset="utf-8">
<style>
  @font-face { font-family: Inter; font-weight: 500; src: url('file://${process.cwd()}/public/fonts/inter-latin-500-normal.woff2'); }
  @font-face { font-family: Inter; font-weight: 700; src: url('file://${process.cwd()}/public/fonts/inter-latin-700-normal.woff2'); }
  @font-face { font-family: Inter; font-weight: 500; font-style: italic; src: url('file://${process.cwd()}/public/fonts/inter-latin-500-italic.woff2'); }
  @page { size: Letter; margin: 0.36in 0.55in; }
  body { font-family: Inter, sans-serif; font-weight: 500; font-size: 8.7pt; line-height: 1.26; color: #000; margin: 0; }
  h1 { font-size: 17pt; font-weight: 700; margin: 0; letter-spacing: -0.01em; }
  .contact { margin: 2pt 0 7pt; color: #333; }
  .contact a { color: inherit; text-decoration: underline; text-underline-offset: 1.5pt; text-decoration-thickness: 0.5pt; }
  .summary { margin: 0 0 4pt; }
  h2 { font-size: 8pt; font-weight: 700; letter-spacing: 0.08em; margin: 9pt 0 4pt; padding-bottom: 3pt; border-bottom: 0.6pt solid #000; }
  .job { margin: 0 0 4pt; break-inside: avoid; }
  .line { display: flex; justify-content: space-between; gap: 12pt; }
  .role { font-weight: 700; }
  .org { font-style: italic; }
  .dates { white-space: nowrap; color: #333; }
  ul { margin: 1.5pt 0 0; padding-left: 12pt; }
  li { margin: 0.5pt 0; }
  .skills p { margin: 0 0 2.5pt; }
  .skills b { font-weight: 700; }
</style></head><body>
<h1>${esc(site.name)}</h1>
<p class="contact">New York, NY · <a href="mailto:${site.email}">${esc(site.email)}</a> · <a href="${site.url}">Portfolio: ${esc(domain)}</a> · <a href="${site.linkedin}">LinkedIn</a></p>
<p class="summary">${esc(cv.summary)}</p>
<h2>EXPERIENCE</h2>
${cv.experience.map((e) => `<div class="job">
  <div class="line"><span><span class="role">${esc(e.role)}</span> | <span class="org">${esc(e.org)}</span>, ${esc(e.place)}</span><span class="dates">${esc(e.dates)}</span></div>
  <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
</div>`).join('\n')}
<h2>EDUCATION</h2>
${cv.educationLines.map((lines) => `<div class="job"><div class="role">${esc(lines.slice(0, 2).join(', '))}</div><div>${esc(lines.slice(2).join(' · '))}</div></div>`).join('\n')}
${(cv.pdfOnlyEducation || []).map(([school, degree, note, dates]) => `<div class="job"><div class="line"><span class="role">${esc(school)}</span><span class="dates">${esc(dates)}</span></div><div>${esc([degree, note].join(' · '))}</div></div>`).join('\n')}
<h2>SKILLS</h2>
<div class="skills">${cv.skills.map(([k, v]) => `<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join('')}</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: 'public/isabella-teubal-cv.pdf', format: 'Letter', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('Wrote public/isabella-teubal-cv.pdf');
