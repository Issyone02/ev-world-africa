# EV World Africa — Website Revamp

A rebuild of [evworldafrica.com](https://evworldafrica.com), the website of EV World Africa, an advocate and provider of sustainable transport and electric mobility solutions.

The revamp was recreated without access to the original codebase, keeping some of the existing site's design cues. It is part of a wider scope of work covering EV World Africa, the Electric Mobility Centre (EMC) and AMP Charging Station. This repository covers EV World Africa only.

**Status:** in development, awaiting review. Not yet approved for production.

## Goals

- Brand-aligned redesign reflecting EV World Africa's advocacy positioning
- Responsive Home, About, Services, Blog, Careers and Contact pages
- Content management, contact form routing and WhatsApp chat
- On-page and technical SEO: metadata, site structure, sitemap and page speed

## Tech stack

- HTML, CSS and vanilla JavaScript (no build step)
- [Supabase](https://supabase.com): database (REST API), authentication and storage
- Google Fonts (Roboto)
- Intended hosting: Vercel

## Project structure

| File | Purpose |
| --- | --- |
| `ev-index.html` | Home |
| `about.html` | Company, goals, mission, vision, values, gallery, team, partners, testimonials |
| `advisory.html` | Advisory Board of Directors |
| `services.html` | Services, consultancy, training, EV Academy, R&D |
| `blog.html` | Blog, article view, comments, sharing |
| `careers.html` | Open roles and applications |
| `contact.html` | Contact details, form and map |
| `report.html` | 2025 Milestone Report |
| `privacy.html`, `terms.html` | Legal pages |
| `sitemap.html` | Human-readable site map |
| `admin.html`, `admin.js` | Admin dashboard |
| `ev-script.js` | Shared site logic and Supabase configuration |
| `ev-style.css` | Global styles |
| `manifest.webmanifest` | Web app manifest |
| `purify.min.js` | DOMPurify 3.4.18, sanitises blog HTML |
| `sitemap.xml`, `robots.txt` | Search engine files |
| `vercel.json` | Home page rewrite; hides the preview from search engines |
| `assets/` | Images, video and PDFs |

## Running locally

```bash
python -m http.server 8000
```

Open `http://localhost:8000/ev-index.html`. Use a server rather than opening the files directly, as some paths start with `/`.

Local forms write to the configured Supabase project, so use a separate development project when testing.

## Configuration

The Supabase project URL and **anon** key are set in three places. Update all of them together:

- `ev-script.js` (`EV_CONFIG`)
- `admin.js` (`CFG`)
- `careers.html` (inline `CFG`)

The anon key is designed to be public. Data is protected only by Row Level Security (RLS). Never put the `service_role` key in this repository or in any browser file.

## Database

| Table | Used for | Public access the site needs |
| --- | --- | --- |
| `blog_posts` | Articles | Read published |
| `blog_comments` | Comments (moderated) | Insert; read approved |
| `testimonials` | Testimonials | Read active |
| `gallery` | Gallery images | Read active |
| `jobs` | Vacancies | Read active |
| `job_applications` | Applications | Insert only |
| `contact_messages` | Contact enquiries | Insert only |
| `marquee_messages` | Announcement bar | Read active |
| `admin_audit_logs` | Admin activity | None |

Storage bucket: `site-images` (public read, admin upload).

The schema and RLS policies are not yet stored here. Add them as SQL migrations.

## Admin dashboard

Visit `/admin.html` and sign in with a Supabase Auth account. It manages posts, comments, testimonials, gallery, jobs, applications, messages and announcements, and shows an audit log.

Disable public sign-ups, and restrict write and private-read policies to approved admin accounts rather than to any signed-in user.

## Assets

The code expects these in `assets/` (names are case-sensitive on the server):

- **Brand:** `ev-logo.png`, `ev-logo-red.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `social-preview.jpg`
- **Media:** `hero.mp4`, `page-hero.webp`, `IMG_9694-scaled.jpg`
- **Services:** `svc-{academy,charge,consult,ev101,fleet,training}.webp`
- **People:** `Seun-Oluwalade-768x768.webp`, `ajibola.jpg`, `michael-agbor.jpg`, `chairman.webp`, `vice-chairman.webp`, `secretary.webp`, `dr-olusegun.webp`, `engr-sam.webp`, `mrs-ife.webp`, `prince-olumide.webp`
- **Partners:** `partner-logo_1-300x143.png` to `partner-logo_13-300x143.png`, `logo-aril.webp`, `logo-enviable.webp`, `logo-ihs.webp`
- **Gallery:** `gallery{1,3,4,5,7,9,10,11,12}.jpg`
- **Documents:** `EV-World-Africa-Milestone-Report-2025_.pdf`, `brochure.pdf`

A `favicon.ico` is also expected in the project root.

## Deployment

`vercel.json` points the root URL to `ev-index.html`.

Until sign-off, keep preview deployments private.

## Before launch

- [ ] Verify RLS on every table and the storage bucket
- [x] Sanitise blog HTML (for example with DOMPurify) and escape related-post titles and categories
- [ ] Add server-side spam protection and rate limiting
- [ ] Email notifications for contact messages and applications
- [x] Add `sitemap.xml`, `robots.txt` and canonical links
- [ ] Add missing Open Graph tags
- [ ] Give blog posts permanent URLs and link comments by post ID
- [ ] Compress images and video, then measure page speed
- [ ] Redirect old website URLs to the new pages
- [ ] Confirm team details, statistics, testimonials and logos

## Ownership

© 2026 EV World Africa. All rights reserved.
