# Urban SDK Demo

Interactive gallery for Urban SDK sample maps built with modern React tooling. The app lists every sample dataset, lets you filter and sort the cards, and provides a detail view with a fully interactive Mapbox scene plus contextual metadata.

## Feature Highlights

-   **Responsive map catalog** – Animated card grid that deduplicates incoming rows, supports search (⌘/Ctrl + J), multi-select source filtering, and label-based sorting.
-   **Detail view** – Dedicated route for each map with Mapbox GL rendering, layer presets (`MAP_LAYERS`), a recenter control, and a collapsible details panel that surfaces query metadata and download links.
-   **Developer speed dial** – Floating actions to simulate failures or force a React Query cache reset, making it easy to test loading and error states.
-   **Accessible UI kit** – Reusable controls (Select, Slider, Tooltip, Popper, IconButton, Theme toggles, etc.) with keyboard support, focus management, and click-away handling.
-   **Animated UX** – Motion-based transitions wrap page mounts, Modal/Popper openings, hover/tap states, and list re-ordering for a polished feel.

## Tech Stack

| Layer        | Libraries                                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------- |
| Framework    | React 19, TypeScript, Vite                                                                                          |
| Routing      | `react-router` 7                                                                                                    |
| Data         | `@tanstack/react-query` for cache + fetching, `fetchJsonWithDelay` helper, sample JSON hosted on `cdn.urbansdk.com` |
| Maps         | `react-map-gl` + Mapbox GL (public token baked into `src/config/constants.ts`)                                      |
| UI/Animation | `motion` for animation primitives, custom UI components, `ldrs` loader                                              |
| Tooling      | ESLint (flat config with React hooks rules), Vitest + Testing Library, TypeScript project refs                      |

## Getting Started

1. **Install dependencies**
    ```bash
    npm install
    ```
2. **Run the dev server**
    ```bash
    npm run dev
    ```
    Vite serves the app with HMR at the printed localhost URL.
3. **Build for production**
    ```bash
    npm run build
    npm run preview  # optional, serves the built assets
    ```

The Mapbox token shipped in `src/config/constants.ts` is public and ready to use. No additional environment variables are required unless you want to substitute your own token or data URL.

## Available Scripts

-   `npm run dev` – Vite dev server with React refresh.
-   `npm run build` – Type-check via `tsc -b` then bundle with Vite.
-   `npm run preview` – Preview the production build locally.
-   `npm run lint` – ESLint across the repo; refs/effects rules are enforced to catch unsafe patterns.
-   `npm run test` / `npm run test:watch` – Vitest unit tests (see `src/lib/__tests__` and component folders).

## Application Flow

1. **Maps page (`/maps`)**
    - Data loads through `useMaps` (React Query) with an artificial delay so loading states are visible.
    - Results pass through `dedupeMapRows`, `filterBySearch`, `filterBySources`, and `sortMapRows`.
    - UI controls include:
        - Search input with debounced query syncing.
        - Multi-select dropdown for data sources (supports “All” pseudo-option).
        - Sort toggle cycling between `none → asc → desc`.
        - Zoom slider that scales card previews.
        - Mobile-only filter popper anchored to the toolbar button.
2. **Map detail (`/maps/:mapId`)**
    - Finds the selected row from cached samples, fetches config + GeoJSON via `useMapConfig` / `useMapData`.
    - When ready, renders a Mapbox map with layered styling, a recenter button, dev dial, and animated detail pane.
    - ErrorBoundary + ErrorThrower expose failure states using the same copy as the list view.
3. **Theming & context**
    - `ThemeProvider` writes the preferred theme to `localStorage` and applies `data-theme` on `<html>`.
    - `ThemeToggle` (IconButton) calls `useTheme().toggleTheme()` to swap dark/light.

## Testing & Quality

-   Utility coverage lives in `src/lib/__tests__` (e.g., formatting helpers, select logic, slider math, map utilities).
-   Component-specific tests can be added under `src/components/**/__tests__`.
-   ESLint enforces React hook rules, ref usage, and React Refresh-friendly exports, so keep memoization/data flow patterns consistent with existing components.

## Project Structure (excerpt)

```
src/
  components/
    maps/             # Map-specific UI (cards, details, dev dial)
    ui/               # Shared controls, popper, tooltip, slider, etc.
  context/            # Theme context/provider/hook
  hooks/              # Media queries, click outside, escape key, React Query hooks
  lib/                # Pure utilities (map utils, select utils, slider math, formatting)
  pages/              # Route-level components (Maps, MapDetail, NotFound)
```

## Technical Decisions

### On Mapbox and the individual map view
I am currently spinning up on Mapbox, but since data was included for a map config and feature sets, I decided to add some simple layers mapping the feature sets for each map card. The `Filters (coming soon)` tab in the `Details` panel would contain filters specific to map data. Since the data types often differ (polygons, lines, points, etc) and the story for each map is different, I would want to spend more time understanding each map before writing a solution for the `Filters` tab with useful filters a user could apply to interact with the map.

### On Vite
I used to use CRA back in the day, but Vite is a much lighter-weight solution that runs quickly, has few dependencies, and seems to be the new norm for frontend development. I’ve been using it for a few years now, and no complaints so far.

### On state management
On bigger projects, I sometimes use global state paradigms such as (lightweight) `Zustand` or (heavier/more opinionated) `Redux`, but for a small project like this, React’s local state seems sufficient and avoids unnecessary boilerplate. Global state can be useful for managing state in a centralized location, but I’ve found that in web apps it often centers around loading states and backend data. As mentioned below, I opt for using frameworks like `Tanstack Query` to manage data state, and this can eliminate the need for a global state paradigm.

### On React Router
`Next.js` is a popular choice for React applications and I prefer it for larger projects that have a lot of navigation. But for the same reason I chose React state, I also chose to keep things simple with `React Router`. It gives me everything I need without requiring more complex decisions on SSR, introducing wait times during development due to caching strategies, etc.

### On Tanstack Query
I typically use `Tanstack Query` because it plays nice with `zod` and `tRPC` and handles all the caching and loading/error states out of the box. For this exercise, we don’t necessarily need it, and I originally had a simple local storage cache built. But upon investigating the size of the feature sets being loaded for individual maps, I realized with a few cached maps we’d be pushing local storage limits. I decided to move to Tanstack for extensibility in case the project scales later, and also to allow caching of map data. You can force-refetch the map data by clicking on the `Developer actions` (wrench) speed dial in the bottom left corner, then clicking `Refresh data` from both the `/maps` and `/maps/:id` routes.

### On error handling
I decided to use class-based error boundaries for this exercise because they’re useful for catching unexpected errors and provide a more generalized approach. You can test by clicking on the `Developer actions` (wrench) speed dial in the bottom left corner, then clicking `Throw error` from both the `/maps` and `/maps/:id` routes.

### On header/page structure
In a typical application I’d separate the app header into a `PageWrapper` component used across the application because the header elements are more standardized. For a simple two-pager like this, I decided to make it more of a toolbar.

### On component generalization
I follow a few principles when building components:
- Keep components readable and break down components that start to have JSX/logic bloat
- Generalize components I will or could reuse
- Use moderation with the first two based on the size of the project and the complexity of the components

### On animations/transitions
The `framer motion` library is tough to use correctly because animations must cascade correctly to avoid strange behavior. This exercise is simple enough to use it without complicating things too much. The layout-based animations for cards especially would be expensive at scale - I’d remove them. But it does provide a clean design for a small dataset where sorting, filtering, and page resizing trigger shuffles/layout changes. On larger applications I opt for available animation/transition support in the UX libraries I’m using (`Chakra` seems to have good support for this), and sometimes I’ll bring in simpler transition libraries like `react-transition-group` to help out as well.

### On virtualization
I decided against virtualizing the map cards for the purposes of this exercise since the sample dataset is small. With larger datasets I would either virtualize the cards or use pagination for the data, depending on fetching options available to me. Mobile could especially benefit from virtualization due to the image content of each card.

### On testing
Besides the user testing I performed myself and the developer actions meant to allow you to test error handling and data fetching behavior yourselves, you’ll notice I used `Vitest` to write unit tests for key functionality. Decisions on what to test were focused on truly testable functionality, not hitting specific coverage percentages. Some code that was originally defined in the component was broken out into pure functions for testability.

### On AI
For the past 6-12 months I’ve been exploring AI, especially `Claude Code`, as a tool to scale my output. After scaffolding some significant personal projects with it, I started incorporating it into my workflow. I like to be upfront about it because it can be a controversial topic on some development teams. I take full responsibility for the quality of my code.
