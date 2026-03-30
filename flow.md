# React Translation Prompt for RMNHS Website

You are tasked with converting the Recto Memorial National High School (RMNHS) PHP/MySQL website to a modern React application. This is the **COMPLETE** project specification and code analysis from the original PHP site.

## 🎯 PROJECT OVERVIEW
**RMNHS Website** - Educational institution site with public pages + full admin CMS.
- **Tech**: PHP/MySQL → **React + Node.js/Express + MySQL** (or Prisma/PostgreSQL)
- **Key Features**: 10+ public pages, 7 admin modules, 14 DB tables, 9 upload categories
- **Authentication**: Email verification + SMTP (implement JWT/OAuth2)
- **Responsive**: Mobile-first CSS Grid/Flexbox (use Tailwind/CSS Modules)

## 📋 CORE STRUCTURE (Mimic Exactly)
Every page follows: `navbar.php` → `<content>` → `header.php` → `footer.php`

**React Structure**:
```
src/
├── components/
│   ├── Navbar.jsx (dropdowns, search, mobile menu)
│   ├── Header.jsx (school name + contacts)
│   ├── Footer.jsx (logos + facilities + social)
│   └── shared/ (Modal, Carousel, Pagination)
├── pages/
│   ├── Home.jsx (index.php - carousel, announcements, news, videos)
│   ├── About/ (department, history, mvc, recognized-structure)
│   ├── Resources/ (learning-materials, usermemo)
│   ├── Research.jsx
│   ├── Transparency.jsx
│   └── Admin/ (dashboard + 7 modules)
├── api/ (mock original PHP endpoints)
└── hooks/ (useFetchContent)
```

## 🗄️ DATABASE (Exact Schema - 14 Tables)
```sql
-- Core tables (implement migrations)
announcement: id, image, announcement_posts, created_at
news: id, image, news_posts, created_at
featured_videos: id, title, desc, filename/url, created_at
research: id, title, grade, dept, year, category, image/pdf
-- + 10 more (school_memorandum, transparency, etc.)
admin_verification: id, email, token, verified
```

**connection/db_connection.php** → Your API backend

## 🚀 MAIN PAGES & FEATURES (Build ALL)

### 1. HOME (index.php - Priority 1)
```
✅ Featured Video Carousel (main video + thumbnail list)
✅ Announcements Grid + Modal + Pagination (fetch_announcements_news.php?type=announcement)
✅ Latest News Grid + Modal + Pagination (fetch_announcements_news.php?type=news)
✅ PHP video query → useEffect fetch
✅ Modals with full descriptions + image zoom
```

### 2. NAVBAR (navbar/navbar.php)
```
✅ Multi-level dropdowns (About, Resources, Transparency)
✅ Search form → search.php (global search across ALL content)
✅ Mobile hamburger + slide-down menus
✅ Active page highlighting (isActive function)
✅ Admin icon link
```

### 3. ADMIN SYSTEM (Full CMS)
```
🛡️ Email verification (verify_admin.php + SMTP)
📝 7 Modules:
  - Announcements (publish/edit/delete + images)
  - News (same)
  - Featured Videos (file upload OR YouTube/Vimeo URL)
  - Research (filters: grade/dept/year/category)
  - Memorandums (4 types: school/division/deped/order)
  - Transparency (15+ document types)
  - Organizational Structure (8 departments)
✅ File uploads: images(5MB), videos(100MB), PDFs
✅ Delete cascades (remove files + DB records)
```

## 🔌 API ENDPOINTS (Recreate PHP Exactly)
```
GET /api/announcements → includes/fetch_announcements_news.php?type=announcement
GET /api/news → ?type=news
POST /api/admin/announcements → publish_announcement.php
POST /api/admin/{type}/edit/{id} → edit_item.php
POST /api/admin/{type}/delete/{id} → delete_item.php
GET /api/search?q=query → admin/search.php (unified search)
```

## 🎨 UI COMPONENTS (Exact Match)
```
✅ Carousel (3 slides, auto-advance, indicators)
✅ Modal popups (announcements, news, departments)
✅ Pagination (3 items/page, first/last buttons)
✅ File upload zones (drag-drop, validation)
✅ Cards with hover effects
✅ Search + filtering (research, transparency)
✅ Dropdowns with submenus
```

## 📁 UPLOAD SYSTEM
```
uploads/
├── announcements/ (images)
├── news/ (images)  
├── featured_videos/ (MP4/WebM)
├── research_images/ + research_pdfs/
├── transparency/ (procurement docs)
└── learning-materials/{grade}/{subject}/ (PDFs)
```
**Validation**: Images(JPG/PNG/WebP), Videos(MP4), PDFs only

## 📱 RESPONSIVE BREAKPOINTS
```
Desktop: >768px (full grids)
Tablet: 480-768px  
Mobile: <480px (stacked, clamp())
Extra Small: <360px (compact typography)
```

## 🎯 TRANSLATION PRIORITIES
1. **Home page** (index.php) → React page w/ API calls
2. **Navbar** → Reusable component
3. **Admin Dashboard** → Protected routes (Auth0/Firebase Auth)
4. **Announcements/News CRUD** → Full admin module
5. **File uploads** → Multer/AWS S3
6. **Search** → Global + category filtering

## 🚫 DON'T MISS:
✅ **CODE_COMPONENTS_AND_FEATURES.md** = Bible (ALL features listed)
✅ **isActive()** function for nav highlighting
✅ **Email verification** flow (not password login)
✅ **Video URL support** (YouTube embeds)
✅ **Mobile dropdown animations**
✅ **Exact maroon color scheme** (#5d0000)

Start with `npm create-react-app rmnhs-react`, install Tailwind, build Navbar + Home first. Use this spec **EXACTLY** - no features omitted!

**Questions? Ask before deviating.**
```

