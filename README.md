## Zustand Persist Counter Demo

This project is a minimal Next.js + Zustand example that demonstrates:

- Global counter state with Zustand
- Persisting state to `localStorage` with `persist`
- Safe hydration handling in App Router client components

The counter store lives in `lib/store/counter-store.ts`.

## Run the demo

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and click `+1` or `-1`.
Refresh the page and the value remains from previous state.

## Key files

- `app/page.tsx`: Counter UI
- `lib/store/counter-store.ts`: Zustand persisted store

## Notes

- Storage key: `zustand-counter`
- Persisted field: `count`
