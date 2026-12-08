# Repository coding guidance

These instructions apply throughout this repository. The portfolio uses static HTML, CSS and vanilla JavaScript. Keep it portable and build-free unless a justified change is agreed.

Use relevant local skills if installed (frontend-design, web-design-guidelines, humanizer, marketing or sales as applicable). Do not assume a particular machine path or that skills are installed. Follow the repository standards below regardless.

## Distinctive frontend standards

### Design direction
- Build interfaces that feel intentionally designed, not generated from a template.
- Establish a visual concept appropriate to the audience and product before implementing UI.
- Prefer clear hierarchy, considered spacing, typography, and restrained color.
- Use existing brand colors when appropriate; do not introduce random colors or gradients.
- Favor believable, useful interfaces over decorative spectacle.

### Avoid AI-slop patterns
- No default purple-gradient hero sections.
- No unnecessary glowing orbs, floating symbols, glassmorphism, or neon effects.
- No generic three-card feature layouts unless the content genuinely calls for them.
- No meaningless badges, fake dashboards, fabricated statistics, or decorative charts.
- No excessive pill buttons, huge rounded corners, or hover animations everywhere.
- No generic headings like "Transforming ideas into reality" unless explicitly requested.
- No filler marketing copy or repeated empty buzzwords.
- No decorative elements without a clear purpose.

### Frontend implementation
- Follow the existing codebase's framework, architecture, and conventions.
- Prefer straightforward HTML, CSS, and JavaScript when those are sufficient.
- Reuse existing components and CSS variables.
- Avoid adding libraries without a concrete benefit.
- Make mobile layouts intentional, not merely scaled-down desktop layouts.
- Use semantic HTML, accessible controls, readable contrast, and keyboard focus states.
- Respect prefers-reduced-motion.
- Keep animations subtle and purposeful.

### Editing existing projects
- Inspect the relevant files before editing.
- Preserve existing functionality unless a change is explicitly requested.
- Make targeted changes rather than rewriting entire files unnecessarily.
- Do not rename files, assets, routes, or IDs without updating references.
- Never invent project achievements, user data, statistics, or working links.
- Fix root causes instead of adding unnecessary workarounds.
- Do not claim something was tested unless it was actually tested.

### Design review
- For frontend design work, use the frontend-design skill when available.
- For UI/UX review, use the web-design-guidelines skill when available.
- Before finishing, review hierarchy, typography, spacing, responsiveness,
  accessibility, consistency, and unnecessary decoration.
- If the result resembles a generic AI template, simplify and improve it.
- Prioritize quality and originality over adding more visual effects.

## Branch and verification workflow
- Work on a development branch; never merge or push changes to main without explicit approval.
- Keep private project links and personal data out of public demos. Do not expose credentials or real user records.
- Keep project cards and detail dialogs consistent; do not claim a demo is live unless verified.
- Check JavaScript with `node --check script.js` and `node --check mini-systems.js` when available. Review project filters, dialogs, mobile navigation, themes, CV links, keyboard focus and playground interactions in a browser before release.
- Clearly distinguish static review from executed tests and report any checks not run.
