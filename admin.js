/* ---- admin.js ---- */
"use strict";
/* ============ EV WORLD ADMIN — Supabase Auth + CRUD ============ */
const CFG = {
  url: "https://xxshwafgckjmhnlvanal.supabase.co",   /* PASTE SUPABASE URL */
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4c2h3YWZnY2tqbWhubHZhbmFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5NzMwNzYsImV4cCI6MjExMzU0OTA3Nn0.AYJ1QAjFD2Xepd_qS_txrYnZ5tHWIdu3lBHrmP7lbiQ",   /* PASTE ANON PUBLIC KEY */
  tokenKey: "evw_admin_token",
  userKey: "evw_admin_user",
  refreshKey: "evw_admin_refresh",
  expiryKey: "evw_admin_expiry"
};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let TOKEN = localStorage.getItem(CFG.tokenKey) || "";

/* ---- Audit Logger ---- */
async function logAction(actionType, targetTable = null, targetId = null, details = {}) {
  if (!TOKEN) return;
  const payload = {
    user_email: localStorage.getItem(CFG.userKey) || 'unknown',
    user_role: 'admin',
    action_type: actionType,
    target_table: targetTable,
    target_id: targetId,
    details: details
  };
  try {
    await api('/rest/v1/admin_audit_logs', {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { Prefer: 'return=minimal' }
    });
  } catch (e) { console.error('Audit log failed:', e); }
}

/* Reads the true total from PostgREST's Content-Range header (no row limit) */
async function countOf(path) {
  const res = await fetch(CFG.url + path, {
    headers: { apikey: CFG.key, Authorization: "Bearer " + TOKEN, Prefer: "count=exact" }
  });
  const cr = res.headers.get("content-range");
  return cr ? parseInt(cr.split("/")[1]) : 0;
}

/* ---------- Auth ---------- */
async function api(path, opts = {}) {
  await ensureFresh();   // never send an expired token
  const res = await fetch(CFG.url + path, {
    ...opts,
    headers: {
      apikey: CFG.key,
      Authorization: "Bearer " + (opts.auth === false ? CFG.key : TOKEN),
      "Content-Type": "application/json",
      ...(opts.headers || {})
    }
  });
  if (res.status === 401) { logout(); throw new Error("Session expired — sign in again."); }
  if (!res.ok) { const t = await res.text(); throw new Error(t || res.statusText); }
  const text = await res.text();
return text ? JSON.parse(text) : null;
}
async function login(email, password) {
  const res = await fetch(CFG.url + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers: { apikey: CFG.key, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description || "Invalid credentials");
  saveSession(data);
  localStorage.setItem(CFG.userKey, email);
  await logAction("LOGIN_SUCCESS", null, null, { email });   // logged BEFORE dashboard loads
  enterDash(email);
}
function logout() {
  TOKEN = "";
  localStorage.removeItem(CFG.refreshKey);
  localStorage.removeItem(CFG.expiryKey);
  localStorage.removeItem(CFG.tokenKey);
  localStorage.removeItem(CFG.userKey);
  $("#dash").hidden = true;
  $("#loginScreen").style.display = "flex";
}
function enterDash(email) {
  $("#loginScreen").style.display = "none";
  $("#dash").hidden = false;
  $("#admUser").textContent = email;
  loadAll();
}

/* ---------- Tabs ---------- */
$$(".adm-tab").forEach(t => t.addEventListener("click", () => {
  $$(".adm-tab").forEach(x => x.classList.remove("active"));
  $$(".adm-panel").forEach(x => x.classList.remove("active"));
  t.classList.add("active");
  $("#panel-" + t.dataset.tab).classList.add("active");
  if (t.dataset.tab === "audit") loadAuditLogs();
}));

/* ---------- Loaders ---------- */
async function loadAll() {
  loadStats(); loadPosts(); loadComments(); loadTs(); loadGal(); loadApps(); loadJobs(); loadMessages(); loadAuditLogs(); loadMarquee(); loadImpact(); loadFaqs();
}
async function loadStats() {
  const [p, c, t, g, a, j, m, logs, drafts, hiddenJobs] = await Promise.all([
    countOf("/rest/v1/blog_posts?select=id"),
    countOf("/rest/v1/blog_comments?select=id&approved=eq.false"),
    countOf("/rest/v1/testimonials?select=id"),
    countOf("/rest/v1/gallery?select=id"),
    countOf("/rest/v1/job_applications?select=id"),
    countOf("/rest/v1/jobs?select=id&active=eq.true"),
    countOf("/rest/v1/contact_messages?select=id&is_read=eq.false"),
    countOf("/rest/v1/admin_audit_logs?select=id"),
    countOf("/rest/v1/blog_posts?select=id&published=eq.false"),
    countOf("/rest/v1/jobs?select=id&active=eq.false")
  ]);
  window._ov = { c, m, drafts, hiddenJobs };
  const card = (label, val, tone, tab) => `
    <button type="button" class="adm-stat2 ${tone}" data-goto="${tab}">
      <span class="adm-stat2-l">${label}</span>
      <b class="adm-stat2-n">${val}</b>
    </button>`;
  $("#admStats").innerHTML =
    card("Blog Posts", p, "t-red", "posts") +
    card("Comments to Moderate", c, "t-amber", "comments") +
    card("Testimonials", t, "t-purple", "testimonials") +
    card("Gallery Photos", g, "t-pink", "gallery") +
    card("Job Applications", a, "t-blue", "applications") +
    card("Active Jobs", j, "t-green", "jobs") +
    card("Unread Messages", m, "t-orange", "messages") +
    card("Audit Logs", logs, "t-slate", "audit");
  $$("#admStats [data-goto]").forEach(el => el.addEventListener("click", () => {
    const t = document.querySelector(`.adm-tab[data-tab="${el.dataset.goto}"]`);
    if (t) t.click();
  }));
  renderAgenda();
}
async function loadPosts() {
  const rows = await api("/rest/v1/blog_posts?select=*&order=created_at.desc");
  $("#postList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main"><b>${esc(r.title)}</b><small>${esc(r.category)} · ${new Date(r.created_at).toLocaleDateString()} · ${r.published ? "🟢 Published" : "🟡 Draft"}</small></div>
      <div class="adm-row-acts"><button class="adm-btn" onclick="editPost(${r.id})">Edit</button><button class="adm-btn del" onclick="delRow('blog_posts',${r.id},'postList')">Delete</button></div>
    </div>`).join("") : `<p class="adm-empty">No posts yet. Click "+ New Post".</p>`;
}
async function loadComments() {
  const rows = await api("/rest/v1/blog_comments?select=*&order=created_at.desc");
  $("#commentList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row ${r.approved ? "" : "pending"}">
      <div class="adm-row-main"><b>${esc(r.name)}</b> <small>on ${esc(r.post_id)}</small><p>${esc(r.comment)}</p></div>
      <div class="adm-row-acts">
        <button class="adm-btn ${r.approved ? "warn" : "ok"}" onclick="toggleApprove(${r.id},${!r.approved})">${r.approved ? "Unapprove" : "Approve"}</button>
        <button class="adm-btn del" onclick="delRow('blog_comments',${r.id},'commentList')">Delete</button>
      </div>
    </div>`).join("") : `<p class="adm-empty">No comments yet.</p>`;
}
async function loadTs() {
  const rows = await api("/rest/v1/testimonials?select=*&order=created_at.desc");
  $("#tsList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main"><b>${esc(r.name)}</b><small>${esc(r.role || "")} · ${"★".repeat(r.rating)}</small><p>${esc(r.quote)}</p></div>
      <div class="adm-row-acts"><button class="adm-btn" onclick="editTs(${r.id})">Edit</button><button class="adm-btn del" onclick="delRow('testimonials',${r.id},'tsList')">Delete</button></div>
    </div>`).join("") : `<p class="adm-empty">No testimonials yet.</p>`;
}
async function loadGal() {
  const rows = await api("/rest/v1/gallery?select=*&order=order_index.asc,created_at.desc");
  $("#galList").innerHTML = rows.length ? `<div class="adm-grid">${rows.map(r => {
    let imgUrl = r.image_url || "";
    if (imgUrl && !imgUrl.startsWith("http") && !imgUrl.startsWith("/")) imgUrl = "/" + imgUrl;
    
    // Determine badge color based on category
   const cat = (r.category || 'events').toLowerCase();
    const badgeColor = cat === 'team' ? '#059669' : (cat === 'advisory' ? '#2563eb' : (cat === 'partners' ? '#7c3aed' : '#888'));
    const badgeLabel = cat === 'team' ? 'Team' : (cat === 'advisory' ? 'Advisory' : (cat === 'partners' ? 'Partner' : 'Event'));
    const displayName = r.member_name || r.caption || 'No Name';
    const displayRole = r.member_role || '';
    return `<div class="adm-thumb">


      <img src="${esc(imgUrl)}" alt="${esc(displayName)}" loading="lazy">
      <div style="padding:8px;font-size:0.8rem;border-top:1px solid #eee;">
        <span style="background:${badgeColor};color:#fff;padding:2px 6px;border-radius:4px;font-size:0.7rem;">${badgeLabel}</span>
        <div style="margin-top:4px;font-weight:bold;">${esc(displayName)}</div>
        ${displayRole ? `<div style="color:#666;">${esc(displayRole)}</div>` : ''}
      </div>
      <div class="adm-thumb-acts">
        <button class="adm-btn" onclick="editGal(${r.id})">Edit</button>
        <button class="adm-btn del" onclick="delRow('gallery',${r.id},'galList')">Delete</button>
      </div>
    </div>`;
  }).join("")}</div>` : `<p class="adm-empty">No gallery photos yet.</p>`;
}
function replyLink(email, subject) {
  const url = "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;
  return `<a class="adm-btn js-reply" data-email="${esc(email)}" data-subject="${esc(subject)}" href="${url}" target="_blank" rel="noopener">Reply by email</a>`;
}

async function loadApps() {
  const rows = await api("/rest/v1/job_applications?select=*&order=created_at.desc");
  $("#appList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main"><b>${esc(r.name)}</b> <small>${esc(r.role)} · ${esc(r.status)}</small>
        <p>📧 ${esc(r.email)} ${r.phone ? "· 📱 " + esc(r.phone) : ""}</p>
        ${/^https?:\/\//i.test(r.cv_link || "") ? `<a href="${esc(r.cv_link)}" target="_blank" rel="noopener" class="adm-cv">View CV ↗</a>` : ""}
        ${r.message ? `<p class="adm-msg-note">${esc(r.message)}</p>` : ""}
      </div>
      <div class="adm-row-acts">
        <select class="adm-sel" aria-label="Status" onchange="setStatus(${r.id}, this.value)">
          ${["New", "Shortlisted", "Rejected"].map(s => `<option ${s === r.status ? "selected" : ""}>${s}</option>`).join("")}
        </select>
        ${replyLink(r.email, "Your application: " + r.role)}
        <button class="adm-btn del" onclick="delRow('job_applications',${r.id},'appList')">Delete</button>
      </div>
    </div>`).join("") : `<p class="adm-empty">No applications yet.</p>`;
}

async function setStatus(id, status) {
  try {
    const rows = await api(`/rest/v1/job_applications?id=eq.${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
      headers: { Prefer: "return=representation" }
    });
    if (!rows?.length) throw new Error("Check your permissions.");
    await logAction("SET_APPLICATION_STATUS", "job_applications", id, { status, name: rows[0].name });
    notify("Status saved.");
  } catch (e) { notify("Could not save: " + e.message, true); }
  loadApps();
}

/* ---------- Generic delete ---------- */
async function delRow(table, id, listEl) {
  if (!confirm("Delete this item permanently?")) return;
  try {
    await api(`/rest/v1/${table}?id=eq.${id}`, { method: "DELETE" });
    await logAction("DELETE_ITEM", table, id, { listEl });
    const fn = { postList: loadPosts, commentList: loadComments, tsList: loadTs, galList: loadGal,
                 appList: loadApps, jobList: loadJobs, messageList: loadMessages, marqueeList: loadMarquee, statsList: loadImpact, faqList: loadFaqs }[listEl];
    fn(); loadStats(); notify("Deleted.");
  } catch (e) { notify("Could not delete: " + e.message, true); }
}
async function toggleApprove(id, val) {
  await logAction(val ? "APPROVE_COMMENT" : "UNAPPROVE_COMMENT", "blog_comments", id, { approved: val });
  await api(`/rest/v1/blog_comments?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ approved: val }) });
  loadComments(); loadStats();
}

/* ---------- Edit modal engine ---------- */
const dlg = $("#editDlg"), form = $("#editForm");
let editing = { table: null, id: null };
function openEditor(title, table, id, fields) {
  editing = { table, id };
  $("#editTitle").textContent = title;
  form.innerHTML = fields.map(f => {
    const v = id && window._rowCache ? window._rowCache[f.name] : f.default || "";
    if (f.type === "textarea") return `<label>${esc(f.label)}<textarea name="${f.name}" rows="${f.rows || 3}" ${f.required ? "required" : ""} maxlength="${f.max || 2000}">${esc(v)}</textarea></label>`;
    if (f.type === "select") return `<label>${esc(f.label)}<select name="${f.name}">${f.options.map(o => `<option value="${o[0]}" ${String(o[0]) === String(v) ? "selected" : ""}>${esc(o[1])}</option>`).join("")}</select></label>`;
    return `<label>${esc(f.label)}<input type="${f.type || "text"}" name="${f.name}" value="${esc(v)}" ${f.required ? "required" : ""} maxlength="${f.max || 500}" ${f.placeholder ? `placeholder="${esc(f.placeholder)}"` : ""}></label>`;
  }).join("") + `<div class="adm-form-acts"><button type="submit" class="btn">${id ? "Save Changes" : "Create"}</button><button type="button" class="adm-btn" id="editCancel">Cancel</button></div>`;
  $("#editCancel").onclick = () => dlg.close();
  $("#editClose").onclick = () => dlg.close();                // red × button
  dlg.onclick = e => { if (e.target === dlg) dlg.close(); };  // click on dark backdrop also closes
  addUploaders();
    addPostTools(table, id);
  dlg.showModal();
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const badLink = IMAGE_FIELDS.some(f =>
    data[f] && !/^(https:\/\/|\/?assets\/)[^\s"'<>]+$/i.test(data[f]));
  if (badLink) return notify("Image links must start with https:// or assets/ and have no spaces or quotes.", true);
    
  if (editing.table === "gallery" && !data.image_url)
    return notify("Choose an image first.", true);
  if (data.rating) data.rating = parseInt(data.rating) || 5;
  if (data.published !== undefined) data.published = data.published === "true";
    if (data.active !== undefined) data.active = data.active === "true";
  if (data.value !== undefined && data.value !== "") data.value = parseInt(data.value, 10) || 0;
  if (data.order_index !== undefined && data.order_index !== "") data.order_index = parseInt(data.order_index, 10) || 0;
  if (data.order_index !== undefined && data.order_index !== "") data.order_index = parseInt(data.order_index, 10) || 0;

  const { table, id } = editing;
  const save = form.querySelector('[type="submit"]');
  save.disabled = true;
  try {
    const rows = await api(`/rest/v1/${table}${id ? `?id=eq.${id}` : ""}`, {
      method: id ? "PATCH" : "POST",
      body: JSON.stringify(data),
      headers: { Prefer: "return=representation" }
    });
    if (!rows?.length) throw new Error("Nothing was saved. Check your permissions.");
    await logAction(`${id ? "UPDATE" : "CREATE"}_${table.toUpperCase()}`, table, rows[0].id, data);
    dlg.close();
    notify("Saved.");
    loadAll();
  } catch (err) {
    notify("Could not save: " + err.message, true);
  } finally { save.disabled = false; }
});

/* ---------- Field definitions ---------- */
const POST_FIELDS = [
  { name: "title", label: "Title", required: true, max: 150 },
  { name: "slug", label: "URL slug (lowercase, hyphens)", required: true, max: 150 },
  { name: "category", label: "Category", required: true, max: 40 },
  { name: "excerpt", label: "Short excerpt (shown on card)", type: "textarea", required: true, rows: 2, max: 300 },
  { name: "content", label: "Full article (HTML allowed: <p>, <h3>, <ul>, <li>, <b>)", type: "textarea", required: true, rows: 12, max: 20000 },
  { name: "cover_url", label: "Cover image URL", max: 300 },
  { name: "author", label: "Author", default: "EV World Africa", max: 80 },
  { name: "published", label: "Status", type: "select", options: [["false", "Draft (hidden)"], ["true", "Published (live)"]] }
];
const TS_FIELDS = [
  { name: "quote", label: "Testimonial quote", type: "textarea", required: true, rows: 4, max: 1200 },
  { name: "name", label: "Name", required: true, max: 80 },
  { name: "role", label: "Role / Company", max: 120 },
  { name: "logo_url", label: "Company Logo (small square image — use Choose File below)", max: 300 },
  { name: "rating", label: "Star rating", type: "select", options: [[5, "★★★★★"], [4, "★★★★"], [3, "★★★"], [2, "★★"], [1, "★"]] },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]] }
];
const GAL_FIELDS = [
  { name: "category", label: "Category", type: "select", required: true, options: [
      ["events", "Event Photo (Gallery)"],
      ["team", "Team Member (About Page)"],
      ["advisory", "Advisory Board (Advisory Page)"],
      ["partners", "Partner Logo (About Page)"]
  ]},
  { name: "image_url", label: "Image URL", required: true, max: 400 },
  { name: "member_name", label: "Member Name (Required for Team/Advisory)", max: 100 },
  { name: "member_role", label: "Role / Title (Required for Team/Advisory)", max: 100 },
  { name: "linkedin_url", label: "LinkedIn URL (Required for Team/Advisory)", max: 300 },
  { name: "caption", label: "Caption (For Event Photos)", max: 120 },
  { name: "order_index", label: "Display Order (1 = shows first, e.g. Chairman = 1, Vice Chairman = 2)", type: "number", default: "0" },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]] }
];

/* ---------- Row cache for editing ---------- */
async function fetchRow(table, id) { const r = await api(`/rest/v1/${table}?id=eq.${id}&select=*`); return r[0]; }
window.editPost = async id => { const r = await fetchRow("blog_posts", id); window._rowCache = r; openEditor("Edit Post", "blog_posts", id, POST_FIELDS); };
window.editTs = async id => { const r = await fetchRow("testimonials", id); window._rowCache = r; openEditor("Edit Testimonial", "testimonials", id, TS_FIELDS); };
window.editGal = async id => { const r = await fetchRow("gallery", id); window._rowCache = r; openEditor("Edit Photo", "gallery", id, GAL_FIELDS); };

$("#addPostBtn").onclick = () => { window._rowCache = null; openEditor("New Blog Post", "blog_posts", null, POST_FIELDS); };
$("#addTsBtn").onclick = () => { window._rowCache = null; openEditor("New Testimonial", "testimonials", null, TS_FIELDS); };
$("#addGalBtn").onclick = () => { window._rowCache = null; openEditor("New Gallery Photo", "gallery", null, GAL_FIELDS); };

/* ---------- Wire login ---------- */
$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const btn = $("#loginBtn"), msg = $("#loginMsg");
  btn.disabled = true; btn.textContent = "Signing in..."; msg.textContent = "";
  try { await login($("#loginEmail").value.trim(), $("#loginPass").value); }
  catch (err) { msg.textContent = "⚠ " + err.message; msg.className = "adm-msg err"; }
  finally { btn.disabled = false; btn.textContent = "Sign In"; }
});
$("#logoutBtn").onclick = async () => {
  await logAction("LOGOUT", null, null, {});   // TOKEN still valid here
  await fetch(CFG.url + "/auth/v1/logout?scope=local", {
    method: "POST",
    headers: { apikey: CFG.key, Authorization: "Bearer " + TOKEN }
  }).catch(() => {});
  logout();
};

/* ---------- Auto-login if session exists ---------- */
if (TOKEN) {
  api("/rest/v1/blog_posts?select=id&limit=1").then(() => enterDash(localStorage.getItem(CFG.userKey) || "")).catch(() => logout());
}

/* ---------- Jobs ---------- */
async function loadJobs() {
  const rows = await api("/rest/v1/jobs?select=*&order=order_index.asc,created_at.desc");
  $("#jobList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main">
        <b>${esc(r.title)}</b>
        <small>📍 ${esc(r.location)} · 💼 ${esc(r.type)} · ⚡ ${esc(r.category)} · ${r.active ? "🟢 Active" : "🟡 Hidden"}</small>
        <p><b>Description:</b> ${esc(r.description)}</p>
        <p><b>Requirements:</b> ${esc(r.requirements)}</p>
      </div>
      <div class="adm-row-acts">
        ${replyLink(r.email, "Re: " + (r.subject || "Your enquiry"))}
        <button class="adm-btn" onclick="editJob(${r.id})">Edit</button>
        <button class="adm-btn del" onclick="delRow('jobs',${r.id},'jobList')">Delete</button>
      </div>
    </div>`).join("") : `<p class="adm-empty">No job openings yet. Click "+ New Job".</p>`;
}

const JOB_FIELDS = [
  { name: "title", label: "Job Title", required: true, max: 120 },
  { name: "location", label: "Location", required: true, max: 80 },
  { name: "type", label: "Job Type (e.g., Full-time, Part-time, Contract)", required: true, max: 40 },
  { name: "category", label: "Category (e.g., Engineering, Technical, Community)", required: true, max: 60 },
  { name: "description", label: "Job Description", type: "textarea", required: true, rows: 4, max: 2000 },
  { name: "requirements", label: "Requirements (one per line, use bullet points)", type: "textarea", required: true, rows: 4, max: 2000 },
  { name: "order_index", label: "Display Order (lower = higher)", type: "number", default: "0" },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]] }
];

window.editJob = async id => { const r = await fetchRow("jobs", id); window._rowCache = r; openEditor("Edit Job", "jobs", id, JOB_FIELDS); };
$("#addJobBtn").onclick = () => { window._rowCache = null; openEditor("New Job Opening", "jobs", null, JOB_FIELDS); };

/* ---------- Messages ---------- */
async function loadMessages() {
  const rows = await api("/rest/v1/contact_messages?select=*&order=created_at.desc");
  $("#messageList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row ${r.is_read ? "" : "pending"}">
      <div class="adm-row-main">
        <b>${esc(r.name)}</b> <small>${esc(r.email)} · ${new Date(r.created_at).toLocaleString()}</small>
        ${r.subject ? `<p><b>Subject:</b> ${esc(r.subject)}</p>` : ""}
        <p>${esc(r.message)}</p>
      </div>
      <div class="adm-row-acts">
        ${replyLink(r.email, "Re: " + (r.subject || "Your enquiry"))}
        <button class="adm-btn ${r.is_read ? "warn" : "ok"}" onclick="toggleRead(${r.id},${!r.is_read})">${r.is_read ? "Mark Unread" : "Mark Read"}</button>
        <button class="adm-btn del" onclick="delRow('contact_messages',${r.id},'messageList')">Delete</button>
      </div>
    </div>`).join("") : `<p class="adm-empty">No messages yet.</p>`;
}

async function toggleRead(id, val) {
  await logAction(val ? "MARK_MESSAGE_READ" : "MARK_MESSAGE_UNREAD", "contact_messages", id, { is_read: val });
  await api(`/rest/v1/contact_messages?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ is_read: val }) });
  loadMessages(); loadStats();
}


/* ---- Human-readable audit renderer ---- */
const TABLE_NOUN = {
  blog_posts: "blog post", jobs: "job opening", testimonials: "testimonial",
  gallery: "gallery photo", blog_comments: "blog comment",
  contact_messages: "contact message", job_applications: "job application",
  impact_stats: "impact stat", faq_items: "FAQ"
};
const ACTION_META = {
  REPLY_STARTED: { verb: "Opened an email reply to", icon: "📧", tone: "mod" },
  SET_APPLICATION_STATUS: { verb: "Changed an application status", icon: "📋", tone: "mod" },
  LOGIN_SUCCESS:     { verb: "Signed in to the admin dashboard", icon: "🔑", tone: "auth" },
  LOGOUT:            { verb: "Signed out of the admin dashboard", icon: "🚪", tone: "auth" },
  DELETE_ITEM:       { verb: "Deleted a", icon: "🗑️", tone: "delete" },
  APPROVE_COMMENT:   { verb: "Approved a blog comment — it is now visible on the site", icon: "✅", tone: "mod" },
  UNAPPROVE_COMMENT: { verb: "Hid a blog comment from the site", icon: "🚫", tone: "mod" },
  MARK_MESSAGE_READ:   { verb: "Marked a contact message as read", icon: "✉️", tone: "mod" },
  MARK_MESSAGE_UNREAD: { verb: "Marked a contact message as unread", icon: "✉️", tone: "mod" }
};

function subjectOf(d) {
  if (!d) return "";
  return d.title || d.name || d.caption || d.role || d.email || "";
}

function humanizeAction(r) {
  const d = r.details || {};
  const table = r.target_table;
  const noun = table ? (TABLE_NOUN[table] || table.replace(/_/g, " ")) : "";
  let verb, icon, tone;

  if (ACTION_META[r.action_type]) {
    ({ verb, icon, tone } = ACTION_META[r.action_type]);
  } else if (r.action_type.startsWith("CREATE_")) {
    verb = "Created a new " + noun; icon = "➕"; tone = "create";
  } else if (r.action_type.startsWith("UPDATE_")) {
    verb = "Updated a " + noun; icon = "✏️"; tone = "update";
  } else {
    verb = r.action_type.replace(/_/g, " ").toLowerCase(); icon = "•"; tone = "mod";
  }

  // DELETE_ITEM needs the noun appended
  let sentence = verb;
  if (r.action_type === "DELETE_ITEM") sentence = verb + " " + noun;

  // Subject context (e.g. the post title)
  const subj = subjectOf(d);
  let context = "";
  if (subj) context = `“${subj}”`;
  else if (r.target_id && r.action_type === "DELETE_ITEM") context = `Record #${r.target_id}`;

  return { sentence, icon, tone, context };
}

/* Smooth open/close animation for <details> */
function animateDetails(details, content) {
  const dur = 280;
  if (!details.open) {
    // OPEN: reveal first so we can measure, then grow
    details.open = true;
    const end = content.scrollHeight;
    content.style.overflow = "hidden";
    content.style.height = "0px";
    content.style.opacity = "0";
    requestAnimationFrame(() => {
      content.style.transition = `height ${dur}ms cubic-bezier(.2,.8,.2,1), opacity ${dur}ms ease`;
      content.style.height = end + "px";
      content.style.opacity = "1";
    });
    setTimeout(() => {
      content.style.height = "";
      content.style.overflow = "";
      content.style.transition = "";
    }, dur);
  } else {
    // CLOSE: shrink to 0, then hide
    const start = content.scrollHeight;
    content.style.overflow = "hidden";
    content.style.height = start + "px";
    requestAnimationFrame(() => {
      content.style.transition = `height ${dur}ms cubic-bezier(.2,.8,.2,1), opacity ${dur}ms ease`;
      content.style.height = "0px";
      content.style.opacity = "0";
    });
    setTimeout(() => {
      details.open = false;
      content.style.height = "";
      content.style.overflow = "";
      content.style.transition = "";
      content.style.opacity = "";
    }, dur);
  }
}

function catOf(r) {
  const a = r.action_type || "";
  if (a === "LOGIN_SUCCESS" || a === "LOGOUT") return "auth";
  if (a.startsWith("CREATE_")) return "create";
  if (a.startsWith("UPDATE_")) return "update";
  if (a === "DELETE_ITEM") return "delete";
  return "moderate";
}
function filterRows(rows) {
  let out = rows;
  if (_typeCat !== "all") out = out.filter(r => catOf(r) === _typeCat);
  const q = _q.trim().toLowerCase();
  if (q) {
    out = out.filter(r => {
      const h = humanizeAction(r);
      const blob = [h.sentence, h.context, r.user_email, r.action_type, r.target_table, JSON.stringify(r.details || {})].join(" ").toLowerCase();
      return blob.includes(q);
    });
  }
  return out;
}
function renderAuditList() {
  const host = $("#auditList");
  if (!host) return;
  const rows = filterRows(_auditCache);
  host.innerHTML = rows.length ? rows.slice(0, 100).map(r => {
    const h = humanizeAction(r);
    return `
    <div class="adm-audit t-${h.tone}">
      <div class="adm-audit-icon">${h.icon}</div>
      <div class="adm-audit-body">
        <div class="adm-audit-sentence">${esc(h.sentence)}${h.context ? ` <span class="adm-audit-ctx">${esc(h.context)}</span>` : ""}</div>
        <div class="adm-audit-meta">by <b>${esc(r.user_email)}</b> · ${new Date(r.created_at).toLocaleString()}</div>
        <details class="adm-audit-details"><summary>View technical details</summary>
          <div class="adm-audit-content"><pre>${esc(JSON.stringify({ action: r.action_type, table: r.target_table, id: r.target_id, ...r.details }, null, 2))}</pre></pre></div>
        </details>
      </div>
    </div>`;
  }).join("") : `<p class="adm-empty">No audit logs match your filters.</p>`;
  $$("#auditList .adm-audit-details").forEach(d => {
    const s = d.querySelector("summary");
    const c = d.querySelector(".adm-audit-content");
    if (s && c) s.addEventListener("click", e => { e.preventDefault(); animateDetails(d, c); });
  });
}
async function loadAuditLogs() {
  await loadActivity();   // refresh cache + activity feed + calendar
  renderAuditList();
  if (window._updateExpCount) window._updateExpCount();
}

/* ---- Admin Mobile Menu Toggle ---- */
const admMb = document.getElementById('admMb');
const admTop = document.querySelector('.adm-top');

if (admMb && admTop) {
  admMb.addEventListener('click', () => {
    admTop.classList.toggle('m-open');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.adm-top')) {
      admTop.classList.remove('m-open');
    }
  });
}

/* ============ OVERVIEW WIDGETS: activity feed + calendar + agenda ============ */
let _auditCache = [];
let _calDate = new Date();
let _dayFilter = null;
let _q = "";
let _typeCat = "all";

function timeAgo(d) {
  const s = (Date.now() - new Date(d).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return Math.floor(s / 60) + "m ago";
  if (s < 86400) return Math.floor(s / 3600) + "h ago";
  return Math.floor(s / 86400) + "d ago";
}

async function loadActivity() {
  const rows = await api("/rest/v1/admin_audit_logs?select=*&order=created_at.desc&limit=2000").catch(() => []);
  _auditCache = rows || [];
  renderActivity();
  renderCalendar();
}

function renderActivity() {
  const host = $("#admActivityWrap");
  if (!host) return;
  let rows = filterRows(_auditCache);
  let note = "";
  if (_dayFilter) {
    rows = rows.filter(r => new Date(r.created_at).toDateString() === _dayFilter.toDateString());
    note = `<div class="adm-filter-note"><span>Showing ${_dayFilter.toDateString()}</span><button type="button" id="admClearFilter">Clear filter</button></div>`;
  }
  host.innerHTML = note + (rows.length ? rows.slice(0, 5).map(r => {
    const h = humanizeAction(r);
    return `<div class="adm-act">
      <span class="adm-act-ic">${h.icon}</span>
      <div class="adm-act-body">
        <b>${esc(h.sentence)}${h.context ? " " + esc(h.context) : ""}</b>
        <small>${esc(r.user_email)}</small>
      </div>
      <span class="adm-act-time">${timeAgo(r.created_at)}</span>
    </div>`;
  }).join("") : `<p class="adm-empty">${_dayFilter ? "No activity on this day." : "No matching activity."}</p>`);
  const cf = $("#admClearFilter");
  if (cf) cf.onclick = () => { _dayFilter = null; renderActivity(); renderCalendar(); };
}

const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function renderCalendar() {
  const host = $("#admCal");
  if (!host) return;
  const today = new Date();
  const y = _calDate.getFullYear(), mo = _calDate.getMonth();

  /* Month + Year selects: jump straight to any period */
  const mSel = $("#calMonth"), ySel = $("#calYear");
  if (mSel && mSel.options.length !== 12) {
    mSel.innerHTML = MONTH_NAMES.map((n, i) => `<option value="${i}">${n}</option>`).join("");
  }
  if (mSel) mSel.value = String(mo);
  if (ySel) {
    const years = new Set([today.getFullYear()]);
    _auditCache.forEach(r => years.add(new Date(r.created_at).getFullYear()));
    const list = [...years].sort((a, b) => b - a);
    ySel.innerHTML = list.map(v => `<option value="${v}">${v}</option>`).join("");
    ySel.value = String(y);
  }

  const days = new Date(y, mo + 1, 0).getDate();
  const first = new Date(y, mo, 1).getDay();
  const active = new Set();
  _auditCache.forEach(r => {
    const d = new Date(r.created_at);
    if (d.getFullYear() === y && d.getMonth() === mo) active.add(d.getDate());
  });
  let html = ["S","M","T","W","T","F","S"].map(d => `<span class="adm-cal-dow">${d}</span>`).join("");
  for (let b = 0; b < first; b++) html += `<span class="adm-cal-cell empty"></span>`;
  for (let d = 1; d <= days; d++) {
    const isToday = today.getFullYear() === y && today.getMonth() === mo && today.getDate() === d;
    const has = active.has(d);
    const isSel = _dayFilter && _dayFilter.getFullYear() === y && _dayFilter.getMonth() === mo && _dayFilter.getDate() === d;
    html += `<button type="button" class="adm-cal-cell${isToday ? " today" : ""}${isSel ? " sel" : ""}" data-day="${d}">${d}${has ? '<span class="adm-cal-dot"></span>' : ""}</button>`;
  }
  host.innerHTML = html;
  $$("#admCal .adm-cal-cell[data-day]").forEach(btn => btn.addEventListener("click", () => {
    const dt = new Date(y, mo, parseInt(btn.dataset.day, 10));
    _dayFilter = (_dayFilter && _dayFilter.toDateString() === dt.toDateString()) ? null : dt;
    renderActivity(); renderCalendar();
  }));
}

function renderAgenda() {
  const host = $("#admAgenda");
  if (!host || !window._ov) return;
  const { c, m, drafts, hiddenJobs } = window._ov;
  const items = [];
  if (c) items.push([c, "comment(s) waiting for approval", "comments"]);
  if (m) items.push([m, "unread contact message(s)", "messages"]);
  if (drafts) items.push([drafts, "draft blog post(s) not yet published", "posts"]);
  if (hiddenJobs) items.push([hiddenJobs, "hidden job opening(s)", "jobs"]);
  host.innerHTML = items.length ? items.map(([n, txt, tab]) => `
    <div class="adm-agenda-row">
      <span class="adm-agenda-n">${n}</span>
      <span class="adm-agenda-t">${txt}</span>
      <button class="adm-btn" type="button" data-goto="${tab}">Manage ›</button>
    </div>`).join("") : `<p class="adm-empty">Nothing needs attention — you're all set.</p>`;
  $$("#admAgenda [data-goto]").forEach(b => b.addEventListener("click", () => {
    const t = document.querySelector(`.adm-tab[data-tab="${b.dataset.goto}"]`);
    if (t) t.click();
  }));
}

/* Widget wiring: calendar selects, Today, search/type filters, CSV export */
(function () {
  const cm = $("#calMonth"), cy = $("#calYear"), ct = $("#calToday"), vfl = $("#admViewFullLog");
  const jump = () => { _calDate = new Date(+cy.value, +cm.value, 1); renderCalendar(); };
  if (cm) cm.addEventListener("change", jump);
  if (cy) cy.addEventListener("change", jump);
  if (ct) ct.addEventListener("click", () => { _calDate = new Date(); _dayFilter = null; renderActivity(); renderCalendar(); });
  if (vfl) vfl.addEventListener("click", () => { const b = document.querySelector('.adm-tab[data-tab="audit"]'); if (b) b.click(); });

  /* ---- Export helpers: honour type dropdown + live search + date range ---- */
  const f = $("#expFrom"), t2 = $("#expTo"), btn = $("#expCsv"), cnt = $("#expCount");
  const iso = d => d.toISOString().slice(0, 10);
  const TYPE_LABEL = { all: "All types", auth: "Logins / Logouts", create: "Created", update: "Updated", delete: "Deleted", moderate: "Moderation" };

  const rangeRows = () => {
    const a = f && f.value ? new Date(f.value + "T00:00:00") : new Date(0);
    const b = t2 && t2.value ? new Date(t2.value + "T23:59:59.999") : new Date(8.64e15);
    return filterRows(_auditCache)                 // ← applies type dropdown + search box
      .filter(r => { const d = new Date(r.created_at); return d >= a && d <= b; })
      .sort((x, y) => new Date(x.created_at) - new Date(y.created_at));
  };
  const updateCount = () => {
    if (!cnt) return;
    const n = rangeRows().length;
    const type = _typeCat !== "all" ? ` · type: ${TYPE_LABEL[_typeCat] || _typeCat}` : "";
    const q = _q.trim();
    cnt.textContent = n + " log(s) in selected range" + type + (q ? ` · matching “${q}”` : "");
  };
  window._updateExpCount = updateCount;

  /* Real-time search + type filter (mirrored across both toolbars) */
  const bindTools = (sid, tid, otherS, otherT) => {
    const s = $(sid), t = $(tid);
    if (s) s.addEventListener("input", () => {
      _q = s.value;
      const o = $(otherS); if (o) o.value = s.value;
      renderActivity(); renderAuditList(); updateCount();
    });
    if (t) t.addEventListener("change", () => {
      _typeCat = t.value;
      const o = $(otherT); if (o) o.value = t.value;
      renderActivity(); renderAuditList(); updateCount();
    });
  };
  bindTools("#actSearch", "#actType", "#auditSearch", "#auditType");
  bindTools("#auditSearch", "#auditType", "#actSearch", "#actType");

  if (btn) {
    const now = new Date();
    if (f && !f.value) f.value = iso(new Date(now.getFullYear(), now.getMonth() - 1, now.getDate()));
    if (t2 && !t2.value) t2.value = iso(now);
    f.addEventListener("change", updateCount);
    t2.addEventListener("change", updateCount);
    updateCount();
    btn.addEventListener("click", () => {
      const rows = rangeRows();
      if (!rows.length) { if (cnt) cnt.textContent = "No logs match the selected range / category."; return; }
      const head = ["created_at", "user_email", "user_role", "action_type", "target_table", "target_id", "details"];
      const escv = v => { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      const lines = [head.join(",")].concat(rows.map(r => [r.created_at, r.user_email, r.user_role, r.action_type, r.target_table || "", r.target_id == null ? "" : r.target_id, JSON.stringify(r.details || {})].map(escv).join(",")));
      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      const tag = _typeCat !== "all" ? "_" + _typeCat : "";
      a.href = URL.createObjectURL(blob);
      a.download = `EV-Audit-Log${tag}_${f && f.value ? f.value : "start"}_to_${t2 && t2.value ? t2.value : "today"}.csv`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      if (cnt) cnt.textContent = rows.length + " log(s) downloaded" + (_typeCat !== "all" ? ` (${TYPE_LABEL[_typeCat]})` : "") + ".";
    });
  }
})();


/* ---- Messages ---- */
function notify(text, isError = false) {
  const box = document.createElement("div");
  box.setAttribute("role", isError ? "alert" : "status");
  box.textContent = text;
  box.style.cssText = `position:fixed;left:50%;bottom:24px;transform:translateX(-50%);
    z-index:999;max-width:90vw;padding:12px 20px;border-radius:8px;color:#fff;
    font-weight:600;background:${isError ? "#dc2626" : "#047857"}`;
  (dlg.open ? dlg : document.body).appendChild(box);
  setTimeout(() => box.remove(), isError ? 6000 : 3000);
}

/* ---- Image upload ---- */
const IMAGE_FIELDS = ["cover_url", "logo_url", "image_url"];
const IMAGE_TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

async function uploadImage(file) {
  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new Error("Use a JPG, PNG or WebP image.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Image must be 5 MB or smaller.");
  const name = `${crypto.randomUUID()}.${ext}`;

  const doUpload = () => fetch(`${CFG.url}/storage/v1/object/site-images/${name}`, {
    method: "POST",
    headers: { apikey: CFG.key, Authorization: "Bearer " + TOKEN, "Content-Type": file.type },
    body: file
  });

  await ensureFresh();          // get a valid token before uploading
  let res = await doUpload();

  // Token died mid-session? Force-refresh once and retry
  if (!res.ok && (res.status === 400 || res.status === 401)) {
    await ensureFresh(true);
    res = await doUpload();
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Upload failed.");
  }
  return `${CFG.url}/storage/v1/object/public/site-images/${name}`;
}

function addUploaders() {
  IMAGE_FIELDS.forEach(field => {
    const urlBox = form.querySelector(`input[name="${field}"]`);
    if (!urlBox) return;
    urlBox.type = "hidden";
    const label = urlBox.parentElement.firstChild;
    label.textContent = label.textContent.replace(" URL", "");

    const preview = document.createElement("img");
    preview.alt = "Selected image";
    preview.style.cssText = "max-height:120px;width:auto;justify-self:start";
    const show = () => {
      preview.style.display = urlBox.value ? "block" : "none";
      if (urlBox.value) preview.src = urlBox.value;
    };

    const picker = document.createElement("input");
    picker.type = "file";
    picker.accept = Object.keys(IMAGE_TYPES).join(",");
    urlBox.after(preview, picker);
    show();

    picker.addEventListener("change", async () => {
      if (!picker.files[0]) return;
      const save = form.querySelector('[type="submit"]');
      save.disabled = true;
      try {
        notify("Uploading, please wait...");
        urlBox.value = await uploadImage(await shrinkImage(picker.files[0]));
        show();
        notify("Image uploaded. Now save your changes.");
      } catch (e) {
        picker.value = "";
        notify(e.message, true);
      } finally { save.disabled = false; }
    });
  });
}


/* ---- Shrink images before upload ---- */
async function shrinkImage(file, maxSide = 1600) {
  const img = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise(done => canvas.toBlob(done, "image/webp", 0.82));
  return blob && blob.size < file.size ? blob : file;
}


/* ---- Stay signed in ---- */
function saveSession(data) {
  TOKEN = data.access_token;
  localStorage.setItem(CFG.tokenKey, TOKEN);
  localStorage.setItem(CFG.refreshKey, data.refresh_token);
  localStorage.setItem(CFG.expiryKey, Date.now() + data.expires_in * 1000);
}

async function ensureFresh(force = false) {
  // The lock stops two requests or tabs renewing at the same time
  const run = async () => {
    TOKEN = localStorage.getItem(CFG.tokenKey) || "";
    const refresh = localStorage.getItem(CFG.refreshKey);
    const expiry = Number(localStorage.getItem(CFG.expiryKey));
    if (!TOKEN || !refresh) return;
    if (!force && Date.now() < expiry - 60000) return;

    const res = await fetch(CFG.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: CFG.key, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refresh })
    });
    if (res.ok) saveSession(await res.json());
    else if (res.status === 400 || res.status === 401) logout();
  };
  if (navigator.locks) await navigator.locks.request("evw-session", run);
  else await run();
}



/* ---- Search and pages ---- */
function addSearchAndPages(listId, label, perPage = 10) {
  const list = document.getElementById(listId);

  const search = document.createElement("input");
  search.type = "search";
  search.className = "adm-sel";
  search.placeholder = `Search ${label}...`;
  search.setAttribute("aria-label", `Search ${label}`);
  search.style.cssText = "width:100%;margin-bottom:12px";

  const button = text => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "adm-btn";
    b.textContent = text;
    return b;
  };
  const prev = button("‹ Previous"), next = button("Next ›");
  const info = document.createElement("span");
  const pager = document.createElement("div");
  pager.style.cssText = "display:flex;gap:12px;align-items:center;justify-content:center;margin-top:16px";
  pager.append(prev, info, next);

  list.before(search);
  list.after(pager);

  let page = 1;
  const show = () => {
    const rows = [...list.querySelectorAll(".adm-row")];
    const q = search.value.trim().toLowerCase();
    const found = rows.filter(r =>
      r.querySelector(".adm-row-main").textContent.toLowerCase().includes(q));
    const pages = Math.max(1, Math.ceil(found.length / perPage));
    page = Math.min(page, pages);
    const visible = new Set(found.slice((page - 1) * perPage, page * perPage));
    rows.forEach(r => (r.style.display = visible.has(r) ? "" : "none"));
    info.textContent = found.length ? `Page ${page} of ${pages} (${found.length})`
      : rows.length ? "No matches" : "";
    prev.disabled = page === 1;
    next.disabled = page === pages;
  };

  search.addEventListener("input", () => { page = 1; show(); });
  prev.addEventListener("click", () => { page--; show(); });
  next.addEventListener("click", () => { page++; show(); });
  new MutationObserver(show).observe(list, { childList: true }); // after each reload
  show();
}

addSearchAndPages("postList", "posts");
addSearchAndPages("appList", "applications");
addSearchAndPages("messageList", "messages");


/* ---- Log reply clicks ---- */
document.addEventListener("click", e => {
  const link = e.target.closest(".js-reply");
  if (!link) return;
  const table = link.closest("#appList") ? "job_applications" : "contact_messages";
  const { email, subject } = link.dataset;
  logAction("REPLY_STARTED", table, null, { email, subject });
});


/* ---- Automatic slug and blog preview ---- */
function makeSlug(text) {
  return text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 150).replace(/^-+|-+$/g, "");
}

function addPostTools(table, id) {
  if (table !== "blog_posts") return;
  const field = name => form.querySelector(`[name="${name}"]`);
  const title = field("title"), slug = field("slug");

  // New posts only, so existing slugs never change by surprise
  let auto = !id;
  title.addEventListener("input", () => { if (auto) slug.value = makeSlug(title.value); });
  slug.addEventListener("input", () => { auto = !slug.value; });

  const button = document.createElement("button");
  button.type = "button";
  button.className = "adm-btn";
  button.textContent = "Preview";

  const frame = document.createElement("iframe");
  frame.title = "Post preview";
  frame.setAttribute("sandbox", ""); // blocks scripts in the preview
  frame.hidden = true;
  frame.style.cssText = "width:100%;height:420px;border:1px solid #ddd;border-radius:8px";

  form.querySelector(".adm-form-acts").before(button, frame);

  const render = () => {
    const cover = field("cover_url").value;
    frame.srcdoc = `<!doctype html><meta charset="utf-8">
      <link rel="stylesheet" href="${new URL("ev-style.css", location.href).href}">
      <style>
        /* Self-contained preview styles — work even when the sandbox blocks ev-style.css */
        * { box-sizing: border-box; }
        body { margin: 0; background: #fff; font-family: "Roboto", Arial, sans-serif; color: #333; line-height: 1.7; }
        img { max-width: 100%; height: auto; display: block; }
        .blog-cover-lg { width: 100%; aspect-ratio: 16/9; max-height: 260px; object-fit: cover; object-position: center top; border-radius: 10px; margin: 0 0 18px; }
        .blog-meta { margin: 0 0 10px; font-size: .85rem; }
        .blog-cat { color: #c50000; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; }
        h2 { font-size: 1.5rem; line-height: 1.25; margin: 0 0 16px; color: #111; }
        .blog-body { font-size: 1rem; }
        .blog-body p { margin: 0 0 1em; }
        .blog-body h3 { font-size: 1.15rem; margin: 1.4em 0 .5em; color: #111; }
        .blog-body ul { margin: 0 0 1em 20px; }
        .blog-body img { border-radius: 8px; margin: 12px 0; max-height: 300px; object-fit: cover; }
      </style>
      <body style="background:#fff"><div class="blog-dlg-in" style="padding:20px">
        ${cover ? `<img class="blog-cover-lg" src="${esc(cover)}" alt="">` : ""}
        <div class="blog-meta"><span class="blog-cat">${esc(field("category").value)}</span></div>
        <h2>${esc(title.value)}</h2>
        <div class="blog-body">${field("content").value}</div>
      </div></body>`;
  };

  button.addEventListener("click", () => {
    frame.hidden = !frame.hidden;
    button.textContent = frame.hidden ? "Preview" : "Hide preview";
    if (!frame.hidden) { render(); frame.scrollIntoView({ block: "nearest" }); }
  });
  form.oninput = () => { if (!frame.hidden) render(); };
}


/* ---- Marquee ---- */
const MARQUEE_FIELDS = [
  { name: "message", label: "Message", required: true, max: 200 },
  { name: "link_url", label: "Link (optional), e.g. careers.html", max: 300 },
  { name: "order_index", label: "Order (lower shows first)", type: "number", default: "0" },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]] }
];
async function loadMarquee() {
  const rows = await api("/rest/v1/marquee_messages?select=*&order=order_index.asc,created_at.desc");
  $("#marqueeList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main"><b>${esc(r.message)}</b>
        <small>${r.active ? "🟢 Showing" : "🟡 Hidden"} ${esc(r.link_url || "")}</small></div>
      <div class="adm-row-acts">
        <button class="adm-btn" onclick="editMarquee(${r.id})">Edit</button>
        <button class="adm-btn del" onclick="delRow('marquee_messages',${r.id},'marqueeList')">Delete</button>
      </div>
    </div>`).join("") : `<p class="adm-empty">No messages yet.</p>`;
}
window.editMarquee = async id => {
  window._rowCache = await fetchRow("marquee_messages", id);
  openEditor("Edit Message", "marquee_messages", id, MARQUEE_FIELDS);
};
$("#addMarqueeBtn").onclick = () => {
  window._rowCache = null;
  openEditor("New Message", "marquee_messages", null, MARQUEE_FIELDS);
};
if (TOKEN) loadMarquee().catch(console.error);

/* ---- Impact Stats (homepage numbers) ---- */
const IMPACT_FIELDS = [
  { name: "label", label: "Stat Label (e.g., EV Chargers Deployed)", required: true, max: 80 },
  { name: "value", label: "Number (e.g., 100)", type: "number", required: true },
  { name: "suffix", label: "Suffix (e.g., + or % — leave empty for none)", max: 4 },
  { name: "order_index", label: "Display Order (lower shows first)", type: "number", default: "0" },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]] }
];
async function loadImpact() {
  const rows = await api("/rest/v1/impact_stats?select=*&order=order_index.asc,created_at.asc");
  $("#statsList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main"><b>${esc(r.label)}</b><small>${esc(String(r.value))}${esc(r.suffix || "")} · order ${r.order_index ?? 0} · ${r.active ? "🟢 Showing" : "🟡 Hidden"}</small></div>
      <div class="adm-row-acts"><button class="adm-btn" onclick="editImpact(${r.id})">Edit</button><button class="adm-btn del" onclick="delRow('impact_stats',${r.id},'statsList')">Delete</button></div>
    </div>`).join("") : `<p class="adm-empty">No impact stats yet. Click "+ New Stat".</p>`;
}
window.editImpact = async id => { const r = await fetchRow("impact_stats", id); window._rowCache = r; openEditor("Edit Impact Stat", "impact_stats", id, IMPACT_FIELDS); };
$("#addStatBtn").onclick = () => { window._rowCache = null; openEditor("New Impact Stat", "impact_stats", null, IMPACT_FIELDS); };

/* ---- FAQ (Home + Contact pages) ---- */
const FAQ_FIELDS = [
  { name: "question", label: "Question", required: true, max: 200 },
  { name: "answer", label: "Answer", type: "textarea", required: true, rows: 4, max: 1500 },
  { name: "order_index", label: "Display Order (lower shows first)", type: "number", default: "0" },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]]}
];
async function loadFaqs() {
  const rows = await api("/rest/v1/faq_items?select=*&order=order_index.asc,created_at.asc");
  $("#faqList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main"><b>${esc(r.question)}</b><small>${r.active ? "🟢 Showing" : "🟡 Hidden"} · order ${r.order_index ?? 0} · ${esc((r.answer || "").slice(0, 60))}${(r.answer || "").length > 60 ? "…" : ""}</small></div>
      <div class="adm-row-acts"><button class="adm-btn" onclick="editFaq(${r.id})">Edit</button><button class="adm-btn del" onclick="delRow('faq_items',${r.id},'faqList')">Delete</button></div>
    </div>`).join("") : `<p class="adm-empty">No FAQs yet. Click "+ New FAQ".</p>`;
}
window.editFaq = async id => { const r = await fetchRow("faq_items", id); window._rowCache = r; openEditor("Edit FAQ", "faq_items", id, FAQ_FIELDS); };
$("#addFaqBtn").onclick = () => { window._rowCache = null; openEditor("New FAQ", "faq_items", null, FAQ_FIELDS); };