# PS99 Values

Responsive Pet Simulator 99 value list (React + TypeScript + Vite). Search, filter and sort pets, eggs, charms and enchants.

## Setup
Requires Node 18+.

```bash
cp .env.example .env
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
```

## Data
- `src/api/ps99.ts` is the only file that talks to the network. It reads `VITE_PS99_API_BASE_URL` and requests the RAP listing from the public Big Games API. Check the path and response shape against the official API docs and adjust `RAP_PATH` / `mapRap` if they differ.
- If the URL is empty, `VITE_USE_MOCK_DATA=true`, or the request fails, the app shows `src/data/mock.ts` under a visible **MOCK DATA** banner (with Retry on errors). Mock values are samples, not real prices.
- No Roblox login, cookies or passwords are needed or requested.
- The API provides prices only. Demand, trend and want/have fields are optional and only shown when present.

## Structure
```
src/
  api/         network access + response mapping
  components/  reusable UI (Header, SearchBar, Toolbar, ItemCard, ...)
  data/        mock dataset + option lists (categories, sorts, ...)
  hooks/       useItems (loading/error), useFavorites (localStorage)
  pages/       ValuesPage
  styles/      tokens.css (theme) + components.css
  types/       shared TypeScript types
  utils/       formatting + filter/sort logic
```

## Extending
- New category: add it to `Category` in `types`, then to `CATEGORIES` and `CATEGORY` (api) in `data/options.ts` / `api/ps99.ts`.
- New filter: add a field to `Filters`, apply it in `utils/filter.ts`, add a control in `components/Toolbar.tsx`.
- Pet thumbnails: resolve image URLs in `api/ps99.ts`, add `imageUrl?` to `Item`, render it in `ItemCard`.

## Accessibility
Labeled controls, radiogroup variant toggle, `aria-pressed` favorites, live status messages, visible focus, reduced-motion support.
