# InvestoXpert – Real Estate Homepage

A responsive real estate homepage built with Next.js, TypeScript and Tailwind CSS, based on the provided Figma design.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- lucide-react (icons)
- clsx (conditional class names)

## Getting Started

Requires Node.js 20.9 or later and npm.

```bash
git clone https://github.com/Prerak-Singla0604/investoxpert-homepage.git
cd investoxpert-homepage
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm start       # run the production build
npm run lint    # ESLint
```

## Features

The page follows the Figma design section by section: hero, trusted developers, featured projects, explore market, market insights, awards, consultation banner, why InvestoXpert, office locations, video testimonials, past events, investment journey, values, call-to-action banners, FAQ and footer.

Interactive parts:

- **Search:** the hero search box filters the featured projects by name, location, city or developer.
- **Project filters:** filter chips (Newest, Highest ROI, Luxury, Ready To Move, Under Construction) and a city dropdown (All NCR, Gurgaon, Noida). These can be combined with each other.
- **Explore market:** each "Explore {city}" button runs a search for that city.
- **Carousels:** market insights and past events, with arrow buttons on larger screens and swipe on touch devices.
- **Testimonials:** clicking a story or a dot shows it as the featured testimonial.
- **FAQ:** an accordion where one question is open at a time.
- **Event popup:** opens shortly after the page loads. It can be closed with the close button, "Maybe Later", the Esc key or a click outside, and it doesn't open again in the same browser session.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # HTML shell, fonts and metadata
│   ├── page.tsx        # Homepage – renders all sections in order
│   └── globals.css     # Tailwind import and design tokens (colours, shadows)
├── components/
│   ├── layout/         # Header, Footer
│   ├── sections/       # One component per homepage section
│   └── ui/             # Shared pieces: Button, Carousel, ProjectCard, ArticleCard, EventPopup…
├── data/
│   └── homepage.ts     # Local sample content (projects, cities, offices, FAQs…)
└── types/
    └── index.ts        # TypeScript interfaces for the data
public/images/          # Images exported from the Figma file
```

`page.tsx` imports the content from `data/homepage.ts` and passes it to each section as props, so the sections only handle presentation.

## How Rendering Works

### Server-side rendering (SSR)

With SSR, the HTML is generated on the server and sent to the browser ready to display, instead of being built in the browser with JavaScript.

The homepage is rendered on the server **for every request**. This is because `page.tsx` reads the URL's search parameters (`?filter=`, `?city=`, `?q=`), and those are only known when a request arrives. Running `npm run build` shows the route as `ƒ /` (rendered on demand). A page that didn't read any request data would be rendered once at build time instead.

For example, opening `/?filter=luxury` returns HTML that already contains only the luxury projects.

### Server Components and Client Components

In the App Router, components are Server Components by default. They run only on the server and send HTML to the browser, not JavaScript. Most of this page is made of Server Components, because most sections only display content.

A component is marked with `"use client"` only when it needs state, effects, event handlers or browser APIs. There are four:

- `HeroSearch` – remembers the selected tab and handles the search form.
- `Carousel` – scrolls when the arrow buttons are clicked.
- `TestimonialViewer` – remembers which testimonial is featured.
- `EventPopup` – opens after a short delay and uses `sessionStorage` to remember that it was closed.

After the HTML loads, React makes these four components interactive (hydration). The FAQ accordion and the city dropdown use the native `<details>` element, so they don't need JavaScript.

### Search and filter flow

1. The user searches in the hero, clicks a filter chip or picks a city.
2. This changes the URL, for example `/?q=noida` or `/?filter=luxury&city=Gurgaon`.
3. On the server, `page.tsx` reads these values and passes them to `FeaturedProjects`.
4. `FeaturedProjects` ignores unknown values, then filters the project list by city, search text and the selected chip.
5. The server returns the updated HTML with the matching projects.

The chips and the city options are normal links, so filtering also works with JavaScript disabled. The filtering code runs only on the server.

## Responsive Design

The layout is mobile-first with Tailwind breakpoints (`sm`, `md`, `lg`, `xl`). Flexbox and Grid handle the layouts: card rows become horizontally swipeable on mobile and grids on larger screens, and side-by-side sections stack vertically on small screens. Exact Figma sizes apply at the design width (1440px). The page was checked in the browser at 375px, 768px, 1024px and 1440px.

## Limitations

- **Sample data:** all content is local sample data. There is no backend or API.
- **Pages outside this assignment** (project details, city pages, articles, careers, privacy, blog) are not built:
  - "View Details" on a project card scrolls to the contact section.
  - "Read more…", "Click Here To View All", "View All Events" and "Watch All Stories" are shown as in the design but aren't clickable.
  - The Careers, Privacy Policy and Blog footer items are plain text.
- **Search:** only the search text is used. The Buy / Rent / AI tabs change the placeholder text only, and the Type dropdown doesn't affect results.
- **"Ready To Move" filter:** it currently shows no results, because every project in the design is still under construction (possession Dec 2026 – Dec 2027).
- **Explore market:** Pune, Mumbai and Bangalore have no projects in the sample data, so their search shows the empty state.
- **Event popup:** it shows the event from the design (Property Expo, 25 August 2026), which has already passed. The design labels the date as Sunday, but 25 August 2026 is a Tuesday, so the popup shows Tuesday.
- **Placeholder copy:** the design includes the FAQ questions but not the answers, so the answers are placeholder copy.
- **Testimonials:** they show still images; there are no video files.
- **Tests:** there are no automated tests.

## Author

Prerak Singla
