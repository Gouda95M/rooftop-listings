# Rooftop: real-estate listings

A listings site for a small fictional agency in Austin. Next.js (App Router), TypeScript, Tailwind CSS, Redux Toolkit. English and Arabic with real RTL.

![Home page](docs/home.jpg)

![Listings page with filters](docs/listings.jpg)

## What it does

### Listings

`/properties` fetches from `/api/properties` and filters by keyword, property type, price range, area range and minimum rooms. Sorting is by date, price or area. Filter state lives in Redux, so the sidebar on desktop and the drawer on mobile stay in sync, and requests are debounced 350ms so typing a price does not fire a request per keystroke. The toolbar switches between the card grid and the map.

### Property page

`/properties/[id]` is its own route (`app/properties/[id]/page.tsx`): gallery with thumbnails, specs, description, features, a single-pin map, the listing agent and three similar homes. An unknown id gets a real 404 from the API and the page shows the "no longer available" state.

### Favourites

The heart on a card stores the id in Redux and mirrors it to `localStorage`. `/favorites` reads the ids back and shows the saved cards, and the header badge counts them.

### Language

`locales/en.json` and `locales/ar.json` carry the same keys and are read through `react-i18next`. Switching language sets `dir="rtl"` on `<html>`, swaps the type to Cairo and stores the choice in a cookie, so the server renders Arabic on the next load instead of flashing English first. Prices stay in Latin digits; counts use Arabic plural forms.

### Loading and errors

Every request goes through `hooks/useRequester.ts`, an axios wrapper that returns `{ data, loading, error, refetch, run }`. The list shows skeletons while loading and a retry state when the request fails. The API routes add a small artificial delay so those states are visible rather than theoretical.

### Contact

The form validates on the client, POSTs to `/api/contact` and shows a success state. Nothing is sent anywhere.

## Structure

```
app/                  routes and API handlers, one folder per route with its own page.tsx
components/ui/        base components: Button, Input, Select, Textarea, Card, Badge, IconButton, Skeleton, EmptyState
components/shared/    composed pieces: PropertyCard, FiltersPanel, MapPanel, PropertyGallery, SiteHeader, SiteFooter
data/properties.ts    12 listings and 3 agents
hooks/                useRequester (axios), useDebouncedValue
lib/                  theme.ts (design tokens), i18n, formatting, types
locales/              en.json, ar.json
store/                Redux Toolkit slices: filters, favourites
public/images/        listing photos
```

`lib/theme.ts` holds every colour, radius and shadow, and `tailwind.config.ts` imports the same object, so a token changes in one place. Components in `components/ui` carry their own design and are reused as they are; pages do not restyle a button.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start
```

Node 20 or newer.

## Notes

- The listings, prices, agents and contact details are invented. There is no backend and no accounts: the API routes return data from `data/properties.ts`, and favourites live in the browser.
- The map is a stylised static map with pins placed from each listing's coordinates, not a tile map, so there is no key to set up. Swapping in Leaflet or Mapbox means changing `components/shared/MapPanel.tsx` only; it already receives the coordinates.
- Photos are from [Unsplash](https://unsplash.com/license) and are stored in `public/images`, so the site makes no external image requests.
- `/properties?view=map` opens straight into map view, and `?lang=ar` switches the language.
