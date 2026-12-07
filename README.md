# Bosque das Avelãs, Comunidade de Aprendizagem: website

The public website of Bosque das Avelãs, the Comunidade de Aprendizagem in Marvão,
built from the design agreed by the external comms team.

- **Public site:** homepage, *Conhecer o projeto* (questions families ask), *O dia a dia*, *Envolve-te*, *Agenda e diário*, event and story pages, privacy page — in Portuguese, English and Spanish.
- **Members' area** (`/membros/`): sign in with email + password; create, edit and publish events and diary stories, the top notice and images. **One role: Admin.**
- **Team wiki** (members' area → *Team wiki*): how the site, domain, newsletter and email were set up and how to run them, for the next comms team. Members only: its text lives in Supabase behind the login, never in this public repository.
- **Hosting:** GitHub Pages, published automatically on every push to `main`.
- **Accounts and content:** [Supabase](https://supabase.com) (EU region).
- **Visit counts:** [PostHog Cloud EU](https://posthog.com), cookieless — no cookie banner needed for it.

Until Supabase is connected, the site shows built-in sample content (the Mergulho
de Outono 2026) and the members' area says it is not connected yet.

---

## One-time setup

### 1. GitHub Pages

1. Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or Actions → *Publish to GitHub Pages* → *Run workflow*).
3. The site appears at `https://<account>.github.io/<repo-name>/`.

### 2. Supabase (sign-in, events, images)

1. Create a free project at supabase.com. **Region: Central EU (Frankfurt).**
2. **SQL Editor → New query →** paste all of [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
3. **Authentication → Sign In / Providers:** keep *Email* on; switch **off** *Allow new users to sign up*. (Members are invited; the database also refuses edits from anyone who was not invited.)
4. **Authentication → URL Configuration:**
   - *Site URL:* `https://<account>.github.io/<repo-name>/`
   - *Redirect URLs:* add `https://<account>.github.io/<repo-name>/entrar.html`
5. **Authentication → SMTP Settings: set up a custom sender.** Without it, Supabase only emails people on your Supabase team, at about 2 emails an hour — invites to anyone else fail with "Email address not authorized". Use the cooperative's email provider or a transactional service (e.g. Brevo).
6. **Project Settings → API:** copy the *Project URL* and the *anon / publishable* key.
7. GitHub → **Settings → Secrets and variables → Actions → Variables → New repository variable**:
   - `SUPABASE_URL` = the Project URL
   - `SUPABASE_ANON_KEY` = the anon / publishable key (it is public by design; the database rules protect the data)
8. Re-run the *Publish to GitHub Pages* workflow.

**Team wiki:** section 6 of `schema.sql` creates the members-only wiki table. The starter pages are in a separate SQL file kept with the comms team's project files (not in this public repository): paste it into the SQL Editor once. After that, members edit the wiki in the members' area.

**Invite the first member:** Authentication → Users → **Invite user** → their email. They get a link, choose a password (10+ characters) and land in the members' area. Remove people with *Delete user* when they leave at the end of a season.

> Never put the **service_role** key anywhere in this repository.

### 3. PostHog (visits)

1. Create a project on **PostHog Cloud EU** (eu.posthog.com).
2. **Settings → Project → Web analytics:** turn on **Cookieless server hash mode** (without it, unique visitors are not counted).
3. **Settings → Project:** make sure **Discard client IP data** is on.
4. Copy the *Project API key* (`phc_…`) → GitHub variable `POSTHOG_KEY`.
5. Optional: build a dashboard, share it read-only, and put its link in `POSTHOG_DASHBOARD_URL` — members then get a *Visits* link.
6. Re-run the workflow.

What is counted: page views on public pages, and clicks on the buttons that match
the comms purposes (sign-up links, *Apoiar*, the four *Envolve-te* doors, contact
emails, maps) as the event `cta_click`. The sign-in page and members' area load
no analytics, and visits are never linked to members.

---

## Everyday editing

| I want to… | Where |
|---|---|
| Add an event or a diary story | Members' area → *Agenda e diário* → *+ Novo evento* / *+ Nova história* |
| Announce something at the top of every page | Members' area → *Aviso do topo* (switch it off afterwards) |
| Change a fixed text on the site (mission, cards, footer) | [`src/i18n.js`](src/i18n.js) — change it in PT, EN and ES |
| Change the texts of *Conhecer o projeto*, *O dia a dia* or *Envolve-te* | [`src/content/pages.js`](src/content/pages.js) — PT, EN and ES side by side |
| Change contact emails, social links, places, funding wording | [`src/config.js`](src/config.js) |
| Add the official funding logos | Put the files in `public/funding/` and set `FUNDING.*.image` in `src/config.js` |
| Replace "Name is coming" | `brand.sub` in `src/i18n.js` |

**Events** move to the diary by themselves the day after their end date.
**Publishing** needs the four checks from the comms rules (purpose, facts, no
recognisable children, the owner's yes). Choosing *Enraizar no Interior* or *CES*
adds the mandatory funding sentence to the page.

**Images:** no children's faces, even with consent — hands, backs, activities,
landscapes. Max 5 MB, JPG/PNG/WebP. Always fill in the image description.

---

## Domain: bosque-das-avelas.org

The site is published at **https://bosque-das-avelas.org** (www redirects to it).

- DNS is on Cloudflare, *DNS only* (grey cloud): four `A` records for `@` →
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`,
  and `CNAME` `www` → `beathumanheart.github.io`.
- GitHub: Settings → Pages → Custom domain = `bosque-das-avelas.org`, *Enforce HTTPS* on.
  `public/CNAME` records the same domain.
- The build uses base path `/` (see `.github/workflows/deploy.yml`).
- Supabase → Authentication → URL Configuration: *Site URL* and *Redirect URLs*
  must use `https://bosque-das-avelas.org`.

---

## For developers

```bash
npm install
cp .env.example .env   # fill in, or leave empty for sample content
npm run dev            # http://localhost:5173
npm run build          # output in dist/
```

Plain HTML pages + small JavaScript modules, built with Vite. No framework.

```
index.html, conhecer.html, dia-a-dia.html, envolve-te.html, agenda.html, evento.html,
privacidade.html, entrar.html, membros/index.html
src/
  config.js     settings (keys come from env / GitHub variables)
  i18n.js       all interface text in PT / EN / ES, date formatting
  layout.js     header, top notice, footer
  posts.js      loading events and stories, status, sample content
  cards.js      event and diary cards
  page.js       renders the text pages
  content/pages.js  texts of Conhecer / O dia a dia / Envolve-te (PT/EN/ES)
  analytics.js  PostHog EU, cookieless
  admin.js      members' area (incl. the team wiki)
  markdown.js   safe Markdown → DOM for wiki pages (no innerHTML)
  login.js      sign-in, invite and password reset
  styles.css    design tokens and styles
supabase/schema.sql   tables, Admin role rules, image storage
.github/workflows/deploy.yml   build and publish to GitHub Pages
```

Fonts are self-hosted (no requests to Google). User text is always inserted as
text, never as HTML. Database access is protected by row-level security: anyone
can read published posts; only invited members can write.
