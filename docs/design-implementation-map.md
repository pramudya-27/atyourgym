# AT YOUR GYM — Design Implementation Map

> Maps every accessible Stitch screen and shared sticker-sheet component to its intended **Astro** (`frontend/public-website`) or **React + Vite** (`frontend/admin-dashboard`) target files, layouts, and reusable components.  
> Existing local architecture (`frontend/public-website`, `frontend/admin-dashboard`, `backend`, `infrastructure`, `docs`, `storage`) is preserved without modification during Stage 0.

---

## 1. Public Website Mapping (`frontend/public-website` — Astro + Tailwind v4)

### Layouts & Global Tokens
| Stitch Source | Local Target File | Notes |
| --- | --- | --- |
| `DESIGN.md` + `tailwind.config.js` | `src/styles/global.css` | Existing palette already matches Stitch hex tokens (`#141714`, `#1C211D`, `#222923`, `#16A36A`, `#24C77A`, `#B8E65A`, `#F4F5F2`, `#A0A8A2`, `#7E8982`). Decide whether to add `Lexend` + `Fragment Mono` fonts alongside `Barlow Condensed`. |
| Shared header, drawer & footer across `Home.html`, `BlogListing.html`, `BlogDetail.html` | `src/layouts/BaseLayout.astro`, `src/components/Navbar.astro`, `src/components/Footer.astro`, `src/components/BrandLogo.astro` | Existing single-page scroll-spy navbar & footer (Instagram link placed in Footer per latest user decision). |

### Screens → Astro Pages & Reusable Components
| Stitch Screen | Astro Route / Page | Target Reusable Components | Status vs Current Local Prototype |
| --- | --- | --- | --- |
| `AT YOUR GYM — Home` (`Home.html`) | `src/pages/index.astro` (`/`) | `HeroSection`, `BrandHighlights`, `AboutSection` (`#about`), `FacilitiesSection` (`#facilities`), `WhyChooseSection` (`#why-choose`), `FreeTrialForm.astro` (`#free-trial`), `LatestBlogPreview` (`#blog`), `LocationsSection` (`#locations`), `ContactForm.astro` (`#contact`) | Already implemented as single-page scrolling site with `#free-trial` and `#contact` separated. Review Stitch `#experience` & `Functional Training` if desired; keep `#instagram` in Footer per user instruction. |
| `AT YOUR GYM — Blog` (`BlogListing.html`) | `src/pages/blog/index.astro` (`/blog`) | `PageHero.astro`, `BlogFeaturedCard`, `BlogFilterBar` (search + category pills), `BlogCard`, `Pagination` | Already implemented with client-side search, category filters, pagination, and empty state. Align tokens/typography as needed. |
| `AT YOUR GYM — Blog Article` (`BlogDetail.html`) | `src/pages/blog/[slug].astro` (`/blog/[slug]`) | `Breadcrumb`, `ArticleHeader`, `ArticleProse`, `ShareButtons` (`Copy Link`), `RelatedArticles`, `FreeTrialBanner.astro` | Already implemented for 6 demo articles. Align heading/callout typography if adopting Stitch `Fragment Mono` metadata. |

### Stitch Components → Public Reusable Components
| Stitch Component (`components/*.html`) | Local Astro Component / CSS Class |
| --- | --- |
| `button.html` (`button-primary`, `button-secondary`, `button-icon`, `button-with-icon`, `button-primary-disabled`) | `.btn-primary`, `.btn-primary-framed`, `.btn-secondary` in `src/styles/global.css` |
| `card.html` (`card-elevated`, `card-action`, `card-interactive`) | `.card-interactive` + reusable section/article card partials |
| `input-field.html` (`input-field-text`, `input-field-icon`) | Shared field styles used in `FreeTrialForm.astro`, `ContactForm.astro`, and `/blog` search |
| `typography.html` (`typography-display`, `typography-body`, `typography-label`) | `.font-display`, `.eyebrow-label`, `.article-prose` in `src/styles/global.css` |

---

## 2. Admin Dashboard Mapping (`frontend/admin-dashboard` — React.js + Vite + TypeScript + Tailwind v4)

> Currently initialized with minimal starter files (`src/App.tsx`, `src/main.tsx`, `src/index.css`) and empty feature folders (`components/`, `features/`, `hooks/`, `layouts/`, `pages/`, `services/`, `types/`, `utils/`). **No React Router or UI libraries are installed yet.**

### Shared Shell & Design System
| Stitch Source | Proposed React Target | Purpose |
| --- | --- | --- |
| `DESIGN.md` + `tailwind.config.js` | `src/index.css` | Tailwind v4 `@theme` tokens for Light Sports Analytics (`#F3F4F2`, `#FFFFFF`, `#E7E9E6`, `#171D19`, `#222923`, `#16A36A`, `#24C77A`, `#B8E65A`, `#008857`, `#DCE1DC`, `#18211C`, `#69736C`) + `Mulish`, `Instrument Sans`, `Spline Sans Mono` |
| Persistent `#app-sidebar` + topbar + logout modal | `src/layouts/AdminLayout.tsx`, `src/components/Sidebar.tsx`, `src/components/Topbar.tsx`, `src/components/LogoutConfirmModal.tsx` | Shared `248px` desktop sidebar (drawer on mobile), `64px` topbar with global search/notifications, unread counters, sign-out confirmation |
| `components/badge.html` | `src/components/ui/Badge.tsx` | Numeric counter (`lime-highlight`), status pills (`Completed`, `Pending`, `Unread`), presence dot |
| `components/button.html` | `src/components/ui/Button.tsx` | `primary`, `secondary`, `destructive`, `icon`, `with-icon` variants |
| `components/card.html` | `src/components/ui/Card.tsx`, `src/components/ui/StatCard.tsx`, `src/components/ui/DarkAnalyticsPanel.tsx` | Light modular cards, KPI stat cards, selective `#171D19` dark analytics panels |
| `components/table.html` | `src/components/ui/DataTable.tsx`, `src/components/ui/Pagination.tsx` | Sortable headers, search toolbar, responsive scroll wrapper, pagination footer |
| `components/typography.html` | `src/components/ui/PageHeader.tsx` | Consistent Title Case headers, descriptions, and action slots |

### Screens → React Pages & Feature Modules
| Stitch Screen | Intended Route | React Page File | Feature Module (`src/features/*`) |
| --- | --- | --- | --- |
| `Dashboard Overview` | `/` (or `/dashboard`) | `src/pages/DashboardOverviewPage.tsx` | `src/features/dashboard/` — Dark KPI hero card (`128 Trials`, Weekly/Monthly toggle), `TrialStatusOverview`, `RecentTrialsTable`, `RecentMessagesList`, `RecentArticlesGrid` |
| `Free Trial Management` | `/free-trials` | `src/pages/FreeTrialManagementPage.tsx` | `src/features/free-trials/` — Search + 4 filters (Location, Interest, Status, Date), `Export to Excel` button (UI trigger), sortable table, `TrialDetailDrawer` with status selector (`Pending`, `Contacted`, `Completed`) |
| `Contact Messages` | `/contact-messages` | `src/pages/ContactMessagesPage.tsx` | `src/features/contact-messages/` — Split inbox list/detail panel, search, subject & read/unread filters, `Mark as Read` action |
| `Article Management` | `/articles` | `src/pages/ArticleManagementPage.tsx` | `src/features/articles/` — List/editor toggle, filters (`art-search`, category, status), article table, `ArticleEditorForm` (title, slug, excerpt, content, category, image picker, SEO title/desc, Preview/Save Draft/Publish) |
| `Category Management` | `/categories` | `src/pages/CategoryManagementPage.tsx` | `src/features/categories/` — Category cards grid with counts, `CategoryFormModal` (Add/Edit), `ReassignDeleteModal` (`Handle Associated Articles`) |
| `Media Library` | `/media` | `src/pages/MediaLibraryPage.tsx` | `src/features/media/` — Media search, responsive asset grid, `MediaPreviewModal`, upload trigger placeholder (Cloudflare R2 in backend phase), delete confirmation |
| `Admin Profile` | `/profile` | `src/pages/AdminProfilePage.tsx` | `src/features/profile/` — Admin summary card, `ProfileInfoForm`, `ChangePasswordForm` |
| *(Not in Stitch — required for auth phase)* | `/login` | `src/pages/LoginPage.tsx` | `src/features/auth/` — Design consistent with `#F3F4F2` / `#171D19` / `#16A36A` tokens once authentication is implemented |

### Supporting TypeScript Layers (Future Implementation)
- `src/types/`: `trial.ts`, `message.ts`, `article.ts`, `category.ts`, `media.ts`, `admin.ts` (align enums across public & admin!).
- `src/services/`: Mock/demo data adapters initially; FastAPI REST client modules in backend integration phase.
- `src/hooks/`: `usePagination`, `useDebounce`, `useDrawer`, `useSidebar`.

---

## 3. Recommended Implementation Order

1. **Data Contract Alignment (Small Spec Step):** Unify branch names, Visit Interest options, and Contact Subject options between Public Website and Admin Dashboard.
2. **Admin Dashboard Design Tokens & Shell:** Install routing (`react-router-dom`) and icon library (e.g. `lucide-react`) only when approved; configure `src/index.css` from Stitch Admin `DESIGN.md`; build `ui/` primitives + `AdminLayout` (`Sidebar`, `Topbar`, `LogoutConfirmModal`).
3. **Admin Core Read-Only Modules:** Implement `Dashboard Overview` (with dark `#171D19` KPI/analytics panel & mock data), then `Free Trial Management` (table + filters + detail drawer) and `Contact Messages` (split inbox).
4. **Admin CMS Modules:** Implement `Category Management` (CRUD + reassignment modal), `Media Library` (grid + preview modal), and `Article Management` (list + full editor with SEO fields).
5. **Admin Account Module:** Implement `Admin Profile` (profile info + password change forms with frontend validation).
6. **Public Website Final Parity Pass:** Review `frontend/public-website` against Stitch `Home.html`, `BlogListing.html`, and `BlogDetail.html` (decide on `Lexend` + `Fragment Mono`, and whether to bring any Stitch `Experience` block elements while keeping Instagram in Footer).
7. **Backend & Storage Phase (Separate Future Stage):** FastAPI + SQLAlchemy + Alembic + MySQL 8 + Cloudflare R2 + real Auth & Excel export.
