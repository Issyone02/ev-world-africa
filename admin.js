"use strict";
/* ============ EV WORLD ADMIN — Supabase Auth + CRUD ============ */
const CFG = {
  url: "https://xxshwafgckjmhnlvanal.supabase.co",   /* PASTE SUPABASE URL */
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4c2h3YWZnY2tqbWhubHZhbmFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5NzMwNzYsImV4cCI6MjExMzU0OTA3Nn0.AYJ1QAjFD2Xepd_qS_txrYnZ5tHWIdu3lBHrmP7lbiQ",   /* PASTE ANON PUBLIC KEY */
  tokenKey: "evw_admin_token",
  userKey: "evw_admin_user"
};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let TOKEN = localStorage.getItem(CFG.tokenKey) || "";

/* ---------- Auth ---------- */
async function api(path, opts = {}) {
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
  return res.status === 204 ? null : res.json();
}
async function login(email, password) {
  const res = await fetch(CFG.url + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers: { apikey: CFG.key, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error_description || "Invalid credentials");
  TOKEN = data.access_token;
  localStorage.setItem(CFG.tokenKey, TOKEN);
  localStorage.setItem(CFG.userKey, email);
  enterDash(email);
}
function logout() {
  TOKEN = "";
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
}));

/* ---------- Loaders ---------- */
async function loadAll() {
  loadStats(); loadPosts(); loadComments(); loadTs(); loadGal(); loadApps(); loadJobs(); loadMessages();
}
async function loadStats() {
  const [p, c, t, g, a, j, m] = await Promise.all([
    api("/rest/v1/blog_posts?select=id", { headers: { Prefer: "count=exact", Range: "0-0" } }).then(r => r.length).catch(() => 0),
    api("/rest/v1/blog_comments?select=id&approved=eq.false", { headers: { Prefer: "count=exact" } }).then(r => r.length).catch(() => 0),
    api("/rest/v1/testimonials?select=id", { headers: { Prefer: "count=exact" } }).then(r => r.length).catch(() => 0),
    api("/rest/v1/gallery?select=id", { headers: { Prefer: "count=exact" } }).then(r => r.length).catch(() => 0),
    api("/rest/v1/job_applications?select=id", { headers: { Prefer: "count=exact" } }).then(r => r.length).catch(() => 0),
    api("/rest/v1/jobs?select=id&active=eq.true", { headers: { Prefer: "count=exact" } }).then(r => r.length).catch(() => 0),
    api("/rest/v1/contact_messages?select=id&is_read=eq.false", { headers: { Prefer: "count=exact" } }).then(r => r.length).catch(() => 0)
  ]);
  $("#admStats").innerHTML = `
    <div class="adm-stat"><b>${p}</b><span>Blog Posts</span></div>
    <div class="adm-stat"><b>${c}</b><span>Comments to Moderate</span></div>
    <div class="adm-stat"><b>${t}</b><span>Testimonials</span></div>
    <div class="adm-stat"><b>${g}</b><span>Gallery Photos</span></div>
    <div class="adm-stat"><b>${a}</b><span>Job Applications</span></div>
    <div class="adm-stat"><b>${j}</b><span>Active Jobs</span></div>
    <div class="adm-stat"><b>${m}</b><span>Unread Messages</span></div>`;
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
  const rows = await api("/rest/v1/gallery?select=*&order=created_at.desc");
  $("#galList").innerHTML = rows.length ? `<div class="adm-grid">${rows.map(r => `
    <div class="adm-thumb">
      <img src="${esc(r.image_url)}" alt="${esc(r.caption || "")}" loading="lazy">
      <div class="adm-thumb-acts"><button class="adm-btn" onclick="editGal(${r.id})">Edit</button><button class="adm-btn del" onclick="delRow('gallery',${r.id},'galList')">Delete</button></div>
    </div>`).join("")}</div>` : `<p class="adm-empty">No gallery photos yet.</p>`;
}
async function loadApps() {
  const rows = await api("/rest/v1/job_applications?select=*&order=created_at.desc");
  $("#appList").innerHTML = rows.length ? rows.map(r => `
    <div class="adm-row">
      <div class="adm-row-main"><b>${esc(r.name)}</b> <small>${esc(r.role)}</small>
        <p>📧 ${esc(r.email)} ${r.phone ? "· 📱 " + esc(r.phone) : ""}</p>
        ${r.cv_link ? `<a href="${esc(r.cv_link)}" target="_blank" class="adm-cv">View CV ↗</a>` : ""}
        ${r.message ? `<p class="adm-msg-note">${esc(r.message)}</p>` : ""}
      </div>
      <div class="adm-row-acts"><button class="adm-btn del" onclick="delRow('job_applications',${r.id},'appList')">Delete</button></div>
    </div>`).join("") : `<p class="adm-empty">No applications yet.</p>`;
}

/* ---------- Generic delete ---------- */
async function delRow(table, id, listEl) {
  if (!confirm("Delete this item permanently?")) return;
  await api(`/rest/v1/${table}?id=eq.${id}`, { method: "DELETE" });
  const fn = { postList: loadPosts, commentList: loadComments, tsList: loadTs, galList: loadGal, appList: loadApps }[listEl];
  fn(); loadStats();
}
async function toggleApprove(id, val) {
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
  dlg.showModal();
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  // coerce numbers/bools
  if (data.rating) data.rating = parseInt(data.rating) || 5;
  if (data.published !== undefined) data.published = data.published === "true";
  if (data.active !== undefined) data.active = data.active === "true";
  if (editing.id) {
    await api(`/rest/v1/${editing.table}?id=eq.${editing.id}`, { method: "PATCH", body: JSON.stringify(data) });
  } else {
    await api(`/rest/v1/${editing.table}`, { method: "POST", body: JSON.stringify(data), headers: { Prefer: "return=minimal" } });
  }
  dlg.close(); loadAll();
});
$("#editClose").onclick = () => dlg.close();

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
  { name: "logo_url", label: "Logo image URL (optional)", max: 300 },
  { name: "rating", label: "Star rating", type: "select", options: [[5, "★★★★★"], [4, "★★★★"], [3, "★★★"], [2, "★★"], [1, "★"]] },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]] }
];
const GAL_FIELDS = [
  { name: "image_url", label: "Image URL", required: true, max: 400 },
  { name: "caption", label: "Caption (optional)", max: 120 },
  { name: "active", label: "Visibility", type: "select", options: [["true", "Show on site"], ["false", "Hide"]]}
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
$("#logoutBtn").onclick = logout;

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
        <button class="adm-btn ${r.is_read ? "warn" : "ok"}" onclick="toggleRead(${r.id},${!r.is_read})">${r.is_read ? "Mark Unread" : "Mark Read"}</button>
        <button class="adm-btn del" onclick="delRow('contact_messages',${r.id},'messageList')">Delete</button>
      </div>
    </div>`).join("") : `<p class="adm-empty">No messages yet.</p>`;
}

async function toggleRead(id, val) {
  await api(`/rest/v1/contact_messages?id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ is_read: val }) });
  loadMessages(); loadStats();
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

/* ---- AUDIT LOG SYSTEM ---- */

// Helper function to log actions securely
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

// INTEGRATE INTO EXISTING FUNCTIONS:

// 1. Login Success
const originalLogin = login; // Preserve reference if needed, or just add inside existing login()
// Inside your existing successful login block, add:
// await logAction('LOGIN_SUCCESS', null, null, { ip: 'client-side' });

// 2. Logout
const originalLogout = logout;
// Inside your existing logout() function, add at the top:
// await logAction('LOGOUT', null, null, {});

// 3. Generic Delete Action
const originalDelRow = delRow;
delRow = async function(table, id, listEl) {
    await logAction('DELETE_ITEM', table, id, { confirmed: true });
    return originalDelRow(table, id, listEl);
};

// 4. Generic Toggle Approve/Read Actions
const originalToggleApprove = toggleApprove;
toggleApprove = async function(id, val) {
    await logAction('MODERATE_COMMENT', 'blog_comments', id, { approved: val });
    return originalToggleApprove(id, val);
};

// 5. Form Submissions (Posts, Jobs, Testimonials, Gallery)
// Find your form submit handler: form.addEventListener('submit', ...)
// After successful POST/PATCH, add:
/*
if (editing.id) {
    await logAction(`UPDATE_${table.toUpperCase().slice(0,-1)}`, editing.table, editing.id, data);
} else {
    // For new items, we need the ID. If using 'return=representation', get it from res.
    // Otherwise log as CREATE without ID or fetch last inserted.
    await logAction(`CREATE_${table.toUpperCase().slice(0,-1)}`, editing.table, null, data);
}
*/

// 6. Load Audit Logs Tab
async function loadAuditLogs() {
    const rows = await api("/rest/v1/admin_audit_logs?select=*&order=created_at.desc&limit=50");
    
    $("#auditList").innerHTML = rows.length ? rows.map(r => `
        <div class="adm-row">
            <div class="adm-row-main">
                <b>${esc(r.action_type)}</b> 
                <small>${esc(r.user_email)} · ${new Date(r.created_at).toLocaleString()}</small>
                ${r.target_table ? `<p>Table: <code>${r.target_table}</code> | ID: ${r.target_id}</p>` : ''}
                ${r.details && Object.keys(r.details).length ? `<pre style="background:#f4f4f4;padding:8px;border-radius:4px;font-size:0.8rem;margin-top:6px;">${JSON.stringify(r.details, null, 2)}</pre>` : ''}
            </div>
        </div>
    `).join("") : `<p class="adm-empty">No audit logs found.</p>`;
}

// Add loadAuditLogs() to your loadAll() function
// loadAll = async () => { loadStats(); ... loadAuditLogs(); };