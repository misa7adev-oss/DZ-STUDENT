# DZ Student (core build)
Static site: HTML + CSS + vanilla JS + Firebase (modular SDK from CDN, no build step).

## Run
Double-click `index.html`. No server needed (classic scripts + Firebase compat SDK). Hosting on any static host also works.

## Firebase setup
1. Console → Authentication → enable **Email/Password**.
2. Realtime Database → create DB → Rules → paste `database.rules.json` (or `firebase deploy --only database`).
3. Storage → enable → paste `storage.rules`.
4. Authentication → Settings → Authorized domains: add your deploy domain.

## Roles (stored in the database)
New accounts get `users/<uid>/role = "student"` automatically. To make someone admin: Firebase Console → Realtime Database → `users` → their UID → set `role` to `"admin"`. Rules only let an existing admin (or the console) change a role; a user can never set it themselves. No scripts or custom claims needed.

## Add universities
Until the admin page exists, import verified data in Console → Realtime Database → Import JSON at `/universities`:
```json
{"u1":{"name":{"ar":"…","fr":"…","en":"…"},"city":"…","website":"https://…","published":true}}
```
Do not publish unverified data. `publicStats` (counts) is set by the admin.

## Deploy
Firebase Hosting (`firebase init hosting`, `firebase deploy`), Netlify, or any static host.

## AI / payments
Never put provider keys in frontend code. Add a Cloud Function that verifies the Firebase ID token, enforces per-plan limits, then calls the AI API.

## Pages and data model (v2)
- Academic hierarchy via query strings: `universities → faculties?universityId= → departments?facultyId= → specialties?departmentId= → subjects?specialtyId= → subject.html?id=`.
  Records need those parent-id fields, `published:true`, and multilingual `name:{ar,fr,en}`.
- Resource: `{title,description,fileUrl,type,subjectId,universityId,specialtyId,academicYear,semester,language,authorId,published,status,downloads}`.
- Quiz: `{title:{},subjectId,duration(min),published,questions:{q1:{type:"single|multi|tf",text:{},options:[{text:{},correct:true}],answer:true,explanation:{}}}}`.
- `admin.html` (admin claim required) edits every collection as JSON, publishes/unpublishes/approves, imports JSON, recomputes `publicStats`.
- Uploads from students start as `published:false` and need admin approval.
- Known limits: quiz scores are computed in the browser (use a Cloud Function for tamper-proof grading); leaderboard, Premium payments and the AI backend are not implemented; roles/plans are set only via Admin SDK.

## Schools (high schools / middle schools / primary schools) — v3
- Page: `schools.html` (tabs: Lycées/ثانويات, CEM/متوسطات, Primaires/ابتدائيات → wilaya → list with search).
- Data path: `schools/{type}/{wilayaSlug}/{id}` (`type` = `secondary|middle|primary`; wilaya slugs are in `js/wilayas.js`, 69 wilayas). Counts live in `schoolCounts/{type}/{wilayaSlug}` and are maintained by the importer.
- **Republish `database.rules.json`** (new `schools` and `schoolCounts` nodes).
- Import (admin only): `admin.html` → "Schools import (CSV)". Columns: `type,wilaya,commune,name_ar,name_fr,address,phone,website` (see `data/schools_template.csv`). `type` accepts ثانوية/lycée/CEM/متوسطة/ابتدائية…; `wilaya` accepts number (1–58), Arabic or French name. Comma or semicolon separated, UTF-8. Re-import updates, never duplicates (same name + commune).
- Fill the CSV only from a verified source (e.g. the Ministry of National Education / directorates of education). Do not publish unverified data.
- The 11 wilayas created in 2026 have no number in `wilayas.js` because sources disagree on numbering; schools there can be imported by name.

## v4 — design system + Bac lessons
- New design system in `css/style.css` (light/dark theme toggle, glass nav, animated hero, responsive menu, scroll-reveal, animated counters).
- **Bac lessons** (`bac.html`, data in `js/bac-data.js`): 6 branches → subjects → chapters. Each chapter has YouTube search buttons (explanation / past papers) that always work, a progress tick saved in the browser, and **curated videos** stored in `bacVideos/{subjectId}/{subjectId-N}`.
- Add a video: sign in as admin, open a chapter, paste a YouTube link (watch / youtu.be / shorts / embed all accepted) + title. Videos play through `youtube-nocookie.com`.
- Chapter ids come from the ORDER in `bac-data.js`; only append new chapters at the end of a list.
- Chapter lists follow the general programme and should be checked against the official Ministry curriculum.
- `database.rules.json` now also has `bacVideos` (public read, admin write) and keeps the `users` index on `email`.

## v5 — Exams library + full admin panel + site customisation
**Library (`library.html`)**: stage (primary / middle / secondary) → year → track (secondary only: 1AS = common-core science/literature, 2AS–3AS = Bac branches) → subject → term 1/2/3 → kind (1st test, 2nd test, term exam, exercises, topics, lessons, review) → numbered files with Download and Solution buttons. Structure and subject lists live in `js/edu-data.js`.
- Data path: `docs/{levelKey}/{subjectId}/{id}` (e.g. `docs/s1-tcsci/math/…`, `docs/m2/ar/…`).

**Admin (`admin.html`)** — tabs:
1. Overview: counters + "Recompute public stats".
2. Files: pick level → subject → term → kind (+ number/title), upload one or many PDFs/images (numbers auto-increment) or paste a direct link (Drive, Telegram…), optional solution, publish/hide/edit/delete. PDF/image ≤ 20 MB go to Firebase Storage under `resources/{uid}/…` (existing storage rules); if Storage is not enabled on your project use direct links.
3. Site appearance: name, logo, colour palette, hero colour + image, top announcement bar, per-language headline texts, footer. Stored in `settings/site` (+ hero image in `settings/media/hero`); applied on every page and cached in the browser.
4. Users: change role student/admin.
5. Advanced: raw JSON editor for every collection and the schools CSV importer.

`database.rules.json` now includes `docs` (public read, admin write), `settings`, `bacVideos`, `schools`, `schoolCounts`.

## v6 — Live classes (teacher rooms)
Pages: `classroom.html` (join by code; teachers create/manage rooms) and `room.html` (the live room). Needs **HTTPS** (Firebase Hosting / Netlify) or `localhost`.
- **Roles:** `users/<uid>/role` = `teacher` (set from Admin → Users; people who press "Request teacher access" appear first with a badge).
- **Flow:** teacher creates room (6-char code + link) → starts class (camera, mic, screen share) → students enter the code → *join request* → teacher accepts/declines → student enters with mic control.
- **Teacher controls:** camera, mic, screen share, allow/forbid student mics for everyone, mute/unmute one student, remove (kick) a student (cannot re-enter), lock the room, end class, chat. Students: mic (when allowed), raise hand, chat.
- **How media flows (no media server):** signalling through Firebase `rooms/<code>/signals`; teacher → each student sends video + one audio track that is a mix of everybody except that student (no echo). Student mics go to the teacher, who mixes them with WebAudio. Muting is enforced in the teacher's browser, not only in the student's UI.
- **Limits:** the teacher's upload bandwidth grows with the number of students (~0.5 Mbit/s each at 640×360). Default max 12 students per room (Admin → Live classes). No recording.
- **TURN server:** plain STUN works on most home/Wi-Fi networks, but many mobile networks need a TURN relay. Paste your TURN credentials as JSON in Admin → Live classes (`settings/rtc`).
- Rules: `rooms`, `teacherRooms` are in `database.rules.json`.
