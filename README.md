# Creative Agency React App

This project is a React + Vite conversion of the provided static Creative Agency website. The goal was to preserve the original UI closely while restructuring the code into a cleaner, more maintainable React application.

## Tech Stack

- React
- Vite
- React Router DOM
- Bootstrap 5

## Features

- Multi-page website converted into route-based React screens
- Shared layout components for navbar and footer
- Data-driven rendering for services and blog posts
- Dynamic blog detail route using URL params
- Blog filtering and sorting handled with React state
- Hash-based scrolling for section links like `/services#seo`
- Responsive Bootstrap layout

## Project Structure

```text
src/
  components/
    layout/
      SiteFooter.jsx
      SiteNavbar.jsx
  data/
    blogPosts.js
    carouselSlides.js
    navigation.js
    services.js
  hooks/
    usePageTitle.js
    useScrollToHash.js
  pages/
    AboutPage.jsx
    BlogDetailPage.jsx
    BlogPage.jsx
    ContactPage.jsx
    HomePage.jsx
    ServicesPage.jsx
  styles/
    site.css
  App.jsx
  main.jsx

public/
  assets/
    images/
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Create production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Routing

- `/` - Home
- `/services` - Services
- `/blog` - Blog listing
- `/blog/:postId` - Blog detail
- `/about` - About
- `/contact` - Contact

## Key Implementation Decisions

### 1. Shared layout instead of repeated HTML

The original static website repeated navbar and footer markup on every page. In React, that was moved into reusable layout components so the structure is easier to maintain.

### 2. Data separated from UI

Services and blog content were placed in `src/data` so page components focus on rendering. This also makes it easier to replace local data with API data later.

### 3. Derived presentation logic

The alternating layout in the Services page is derived from the array index instead of being stored in the service data. This keeps content data cleaner and avoids storing UI-only values.

### 4. Dynamic blog detail route

Instead of a single placeholder detail page, blog details use a dynamic route (`/blog/:postId`). This is closer to how a real application would scale.

### 5. Small custom hooks for repeated behavior

- `usePageTitle` updates the browser tab title per page
- `useScrollToHash` restores anchor-like scrolling behavior when navigating to section hashes

## Notes

- Original extracted static source is preserved in `source_site/creative_agency_updated_site`
- Image assets are served from `public/assets/images`
- Bootstrap is loaded through npm instead of CDN

## Submission Summary

This project was implemented as a structured React migration rather than a direct HTML copy. The focus was on preserving the design while improving maintainability, routing, reusability, and separation of concerns.
