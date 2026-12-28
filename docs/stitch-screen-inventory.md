# AT YOUR GYM — Stitch Screen Inventory

> Retrieved via `stitch_StitchMCP` (`project_list`, `project_get`, `canvas_list`, `file_list`, `file_get`) on 2026-12-28.  
> All listed screens are `DESIGN_V2` desktop canvas nodes (`1280px` width) owned by the connected account. **Zero inaccessible or unretrieved screens.**

---

## 1. Accessible Stitch Projects Summary

| Project Name | Resource ID | Type | Visibility | Canvas URL | Total Screens | Component Files | Image Assets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `AT YOUR GYM Public Website` | `projects/2459126133823706807` | `DESIGN_V2` | `PRIVATE` | https://stitch.google.com/projects/2459126133823706807 | 3 (+ 1 `DESIGN.md`) | 4 | 11 |
| `AT YOUR GYM Admin Dashboard` | `projects/13481533038943789884` | `DESIGN_V2` | `PRIVATE` | https://stitch.google.com/projects/13481533038943789884 | 7 (+ 1 `DESIGN.md`) | 5 | 5 |

*(Shared projects filter `view=shared` returned empty `{}`.)*

---

## 2. Project A — `AT YOUR GYM Public Website`

- **Canvas Design System Card:** `AT YOUR GYM — Design System` (`DESIGN.md`, `7,560 B`) + `tailwind.config.js` (`3,464 B`)
- **Sticker Sheet Components:** `components/button.html`, `components/card.html`, `components/input-field.html`, `components/typography.html`
- **Image Assets (`images/`):** `hero_athlete.jpg`, `about_interior.jpg`, `facility_strength.jpg`, `facility_cardio.jpg`, `facility_functional.jpg`, `facility_classes.jpg`, `experience_wide.jpg`, `isometric_fitness_illustration.jpg`, `blog_featured.jpg`, `blog_nutrition.jpg`, `location_branch.jpg`

### Screens

| # | Screen Title | Source Path & Node ID | Canvas Size | Intended Purpose | Major Sections & Components |
| --- | --- | --- | --- | --- | --- |
| 1 | `AT YOUR GYM — Home` | `screens/at-your-gym-home/Home.html` (`node_5743793433697532648`, 74 KB) | `1280 × 9912` | Single-page scrolling public homepage | Section IDs: `#hero`, `#about`, `#why-us`, `#facilities`, `#experience`, `#free-trial`, `#articles`, `#locations`, `#instagram`, `#contact`. Mobile menu drawer (`menu`/`close`). Forms: **Free Trial** (`trial-name`, `trial-whatsapp`, `trial-location`, `trial-interest` [5 options], `trial-source` [Instagram/TikTok/Google Search/Friend/Other], `trial-other`) and **Contact** (`contact-name`, `contact-email`, `contact-whatsapp`, `contact-subject`, `contact-message`). |
| 2 | `AT YOUR GYM — Blog` | `screens/at-your-gym-blog/BlogListing.html` (`node_16511424598300770852`, 30 KB) | `1280 × 2569` | Independent blog listing & filter page | Hero heading (`TRAINING, NUTRITION & LONGEVITY.`), featured article highlight, search field (`blog-search`), category pills (`All`, `Health & Wellness`, `Nutrition`, `Workout & Exercise`, `Healthy Lifestyle`), 6-article card grid, pagination (`Previous`, `1`, `Next`). |
| 3 | `AT YOUR GYM — Blog Article` | `screens/at-your-gym-blog-detail/BlogDetail.html` (`node_3222855693041954876`, 20 KB) | `1280 × 2735` | Independent blog article detail page | Article header (`Structuring Progressive Overload Without Burning Out`), featured image, structured reading sections (`1. Progress Is More Than Weight on the Bar`, `2. Leave One to Two Reps in Reserve`, `3. Schedule Planned Deload Weeks`), `Copy Link` share button, 3-card `Related Articles` grid. |

> **Scope Note:** `Home.html` on Stitch contains an `#instagram` section, whereas the user previously removed the dedicated Instagram gallery from the local Astro homepage and moved the Instagram link into the Footer. Also, Stitch `Home.html` uses placeholder branches (`Central Flagship`, `South District`, `West Studio`) and includes `Functional Training` and `TikTok`. Reconcile those during Stage 1+ implementation before wiring real client content.

---

## 3. Project B — `AT YOUR GYM Admin Dashboard`

- **Canvas Design System Card:** `AT YOUR GYM Admin — Design System` (`DESIGN.md`, `6,814 B`) + `tailwind.config.js` (`3,540 B`)
- **Sticker Sheet Components:** `components/badge.html`, `components/button.html`, `components/card.html`, `components/table.html`, `components/typography.html`
- **Image Assets (`images/`):** `avatar_admin.jpg`, `article_strength_training.jpg`, `article_nutrition_macros.jpg`, `article_recovery_mobility.jpg`, `article_cardio_hiit.jpg`

### Screens (All 7 Agreed Admin Modules)

| # | Screen Title | Source Path & Node ID | Canvas Size | Intended Purpose | Major Sections & Components |
| --- | --- | --- | --- | --- | --- |
| 1 | `Dashboard Overview` | `screens/dashboard-overview/DashboardOverview.html` (`node_7847788597281574701`, 46.6 KB) | `1280 × 1333` | Operational landing dashboard | Sidebar (`#app-sidebar`) + Logout confirmation modal, topbar (`global-search`, `notifications`), dark analytics KPI panel (`128 Trials`, `Weekly`/`Monthly` toggle), `Trial Status Overview`, `Recent Free Trial Registrations` table (`Customer`, `WhatsApp`, `Preferred Location`, `Visit Interest`, `Submitted`, `Status`), `Recent Contact Messages`, `Recent Articles` preview cards. |
| 2 | `Free Trial Management` | `screens/free-trial/FreeTrialManagement.html` (`node_1275752792403362612`, 28.8 KB) | `1280 × 1024` | Lead review, filtering & Excel export | Search (`trial-search`), filters (`filter-location`, `filter-interest`, `filter-status`, `filter-date`), `Export to Excel` button, sortable table (`Name`, `WhatsApp`, `Preferred Location`, `Visit Interest`, `Source`, `Registration Date`, `Status`, `Actions`), pagination (`Prev`/`Next`), registration detail drawer/panel with status updater (`detail-status-select`: `Pending`, `Contacted`, `Completed`). |
| 3 | `Contact Messages` | `screens/contact-messages/ContactMessages.html` (`node_11258618818411570720`, 23.5 KB) | `1280 × 1024` | Inbox for general inquiries | Split list/detail inbox layout, search (`msg-search`), subject filter (`msg-subject-filter`: `Partnership`, `Group Session`, `Media & Press`, `General Inquiry`), read/unread filter (`msg-status-filter`), unread dot/badge list items, detail view (`Corporate Wellness Partnership`), `Mark as Read` button. |
| 4 | `Article Management` | `screens/article-management/ArticleManagement.html` (`node_4352454948374648061`, 29.2 KB) | `1280 × 1024` | Blog CMS listing & editor | Dual view (`#article-list-view` + `#article-editor-view`), `#article-toolbar` (`art-search`, `art-cat-filter`, `art-status-filter`, `Create Article`), table (`Article`, `Category`, `Author`, `Date`, `Status`, `Actions`: `Edit`/`Delete`), editor fields (`ed-title`, `ed-slug`, `ed-excerpt`, `ed-content`, `ed-category`, `ed-image`, `ed-seo-title`, `ed-seo-desc`), `Preview`, `Save Draft`, `Publish`. |
| 5 | `Category Management` | `screens/categories/CategoryManagement.html` (`node_6587043796754490721`, 21.2 KB) | `1280 × 1024` | Blog category CRUD & reassignment | Category card grid (`#cat-grid`) showing article counts with `Edit`/`Delete`, `Add Category` modal (`cat-name-input`, `cat-desc-input`, `Save Category`), `Handle Associated Articles` reassignment modal (`reassign-select`, `Move & Delete`). |
| 6 | `Media Library` | `screens/media-library/MediaLibrary.html` (`node_15890883803000304781`, 18.6 KB) | `1280 × 1024` | Object storage media browser (Cloudflare R2 target) | Search (`media-search`), card grid (`#media-grid`) with `Preview` and `Delete` actions, image detail/preview modal (`Close`). |
| 7 | `Admin Profile` | `screens/admin-profile/AdminProfile.html` (`node_10339352961122515151`, 17.5 KB) | `1280 × 1024` | Account settings & password update | Admin identity card (`Bima Santoso`, `avatar_admin.jpg`), `Profile Information` form (`prof-name`, `prof-email`, `prof-role`, `Save Profile Changes`), `Change Password` form (`pw-current`, `pw-new`, `pw-confirm`, `Update Password`). |

---

## 4. Data Alignment Flags Observed Across Stitch Projects

These discrepancies were observed directly between the two Stitch projects and must be unified during implementation:

1. **Branch Locations:** Public `Home.html` uses placeholders `Central Flagship`, `South District`, `West Studio`, while Admin `FreeTrialManagement.html` uses `Senopati Flagship`, `PIK Avenue Studio`, `Kuningan City`.
2. **Visit Interests:** Public `Home.html` has `General Free Trial`, `Strength Training`, `Cardio Training`, `Group Fitness`, `Explore Gym Facilities`, while Admin `FreeTrialManagement.html` has `Strength & Conditioning`, `Functional HIIT`, `Personal Training Intro`, `Mobility & Recovery`.
3. **Contact Subjects:** Public `Contact` / local Astro prototype uses 6 options (`General Inquiry`, `Facilities Information`, `Classes Information`, `Location Information`, `Partnership`, `Other`), while Admin `ContactMessages.html` uses `Partnership`, `Group Session`, `Media & Press`, `General Inquiry`.
4. **Public Typography:** Stitch Public uses `Lexend` + `Fragment Mono`, whereas existing local Astro prototype uses `Manrope` (both share `Barlow Condensed`).
5. **Instagram Placement:** Stitch `Home.html` includes `#instagram`, whereas the current local Astro website keeps Instagram inside the Footer only.
6. **Non-screen files noted:** No Stitch screens were created for Admin Login / Forgot Password (only Logout confirmation modal inside each admin screen). Plan a matching login route separately when implementing auth.
