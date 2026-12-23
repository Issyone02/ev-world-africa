# EV World Africa

Official website for EV World Africa — advancing electric mobility, clean transportation, and capacity building across Nigeria.

## 🚀 Tech Stack

- Static HTML/CSS/JavaScript
- Supabase (Backend, Auth, Database)
- Hosted on [your hosting platform]

## 📁 Project Structure

- `ev-index.html` — Home page
- `about.html` — About Us
- `advisory.html` — Advisory Board of Directors
- `services.html` — Services (merged from 5 sub-pages)
- `blog.html` — Blog with CMS
- `careers.html` — Job listings + applications
- `contact.html` — Contact form
- `report.html` — Milestone Report 2025 viewer
- `admin.html` — CEO/Admin dashboard (protected by Supabase Auth)
- `ev-style.css` — Global design system
- `ev-script.js` — Shared JavaScript logic
- `admin.js` — Admin dashboard logic

## 🔐 Admin Dashboard

Access: `/admin.html`  
Authentication: Supabase Auth (email + password)  
Features: Manage blog posts, comments, testimonials, gallery, jobs, applications, and contact messages.

## 🛡️ Security

- Row Level Security (RLS) on all Supabase tables
- Honeypot + rate limiting on all public forms
- XSS protection via `textContent` rendering
- SQL injection prevention via Supabase PostgREST API

## 📄 License

© 2026 EV World Africa. All rights reserved.
